import { useEffect, useState } from 'react'
import { Table, Button, Form, Input, Select, Space, message, Popconfirm, Tag } from 'antd'
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import { coursesAPI } from '../services/api'
import CourseModal from '../components/CourseModal'

export default function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [searchForm] = Form.useForm()
  const [modalForm] = Form.useForm()

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  })

  const [filters, setFilters] = useState({
    keyword: '',
    status: '',
    category: '',
    sortField: '',
    sortOrder: '',
  })

  useEffect(() => {
    fetchCategories()
    fetchCourses()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await coursesAPI.getCategories()
      setCategories(response.data)
    } catch (error) {
      console.error('获取课程分类失败:', error)
    }
  }

  const fetchCourses = async (pageNum = 1, pageSize = 10, filterObj = filters) => {
    try {
      setLoading(true)
      const response = await coursesAPI.getCourses({
        page: pageNum,
        pageSize,
        ...filterObj,
      })
      setCourses(response.data.list)
      setTotal(response.data.total)
      setPagination({ current: pageNum, pageSize })
    } catch (error) {
      message.error('获取课程列表失败')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (values) => {
    const newFilters = {
      keyword: values.keyword || '',
      status: values.status || '',
      category: values.category || '',
      sortField: '',
      sortOrder: '',
    }
    setFilters(newFilters)
    fetchCourses(1, pagination.pageSize, newFilters)
  }

  const handleTableChange = (paginationInfo, _filters, sorter) => {
    const sortField = sorter.field === 'student_count' ? 'student_count' : ''
    const sortOrder = sorter.order === 'ascend' ? 'ascend' : sorter.order === 'descend' ? 'descend' : ''
    const newFilters = {
      ...filters,
      sortField,
      sortOrder,
    }
    setFilters(newFilters)
    fetchCourses(paginationInfo.current, paginationInfo.pageSize, newFilters)
  }

  const handleAddCourse = () => {
    setEditingCourse(null)
    modalForm.resetFields()
    setModalVisible(true)
  }

  const handleEditCourse = (course) => {
    setEditingCourse(course)
    setModalVisible(true)
  }

  const handleDeleteCourse = async (id) => {
    try {
      await coursesAPI.deleteCourse(id)
      message.success('删除成功')
      fetchCourses(pagination.current, pagination.pageSize)
    } catch (error) {
      message.error('删除失败')
      console.error(error)
    }
  }

  const handleToggleStatus = async (id) => {
    try {
      await coursesAPI.toggleCourseStatus(id)
      message.success('状态切换成功')
      fetchCourses(pagination.current, pagination.pageSize)
    } catch (error) {
      message.error('操作失败')
      console.error(error)
    }
  }

  const handleModalClose = () => {
    setModalVisible(false)
    setEditingCourse(null)
  }

  const handleModalSubmit = async (values) => {
    try {
      if (editingCourse) {
        await coursesAPI.updateCourse(editingCourse.id, values)
        message.success('更新成功')
      } else {
        await coursesAPI.createCourse(values)
        message.success('创建成功')
      }
      handleModalClose()
      fetchCourses(pagination.current, pagination.pageSize)
    } catch (error) {
      message.error('操作失败')
      console.error(error)
    }
  }

  const columns = [
    {
      title: '课程名称',
      dataIndex: 'name',
      width: 200,
      render: (text) => <span style={{ fontWeight: 'bold' }}>{text}</span>,
    },
    {
      title: '讲师',
      dataIndex: 'instructor',
      width: 120,
    },
    {
      title: '分类',
      dataIndex: 'category',
      width: 120,
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: '课时',
      dataIndex: 'lesson_count',
      width: 80,
      sorter: false,
    },
    {
      title: '选课人数',
      dataIndex: 'student_count',
      width: 120,
      sorter: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'published' ? 'green' : 'orange'}>
          {status === 'published' ? '已发布' : '草稿'}
        </Tag>
      ),
    },
    {
      title: '操作',
      width: 180,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            size="small"
            onClick={() => handleToggleStatus(record.id)}
          >
            {record.status === 'published' ? '下架' : '发布'}
          </Button>
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditCourse(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="删除课程"
            description="确定要删除这个课程吗？"
            onConfirm={() => handleDeleteCourse(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>课程管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddCourse}>
          新增课程
        </Button>
      </div>

      <Form
        form={searchForm}
        layout="horizontal"
        onFinish={handleSearch}
        style={{ marginBottom: '24px' }}
      >
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Form.Item name="keyword" style={{ flex: '1 1 200px', marginBottom: 0 }}>
            <Input placeholder="搜索课程名/讲师" />
          </Form.Item>
          <Form.Item name="status" style={{ flex: '0 1 150px', marginBottom: 0 }}>
            <Select placeholder="按状态筛选" allowClear>
              <Select.Option value="published">已发布</Select.Option>
              <Select.Option value="draft">草稿</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="category" style={{ flex: '0 1 150px', marginBottom: 0 }}>
            <Select placeholder="按分类筛选" allowClear>
              {categories.map((cat) => (
                <Select.Option key={cat} value={cat}>{cat}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Button type="primary" htmlType="submit">
            搜索
          </Button>
        </div>
      </Form>

      <Table
        columns={columns}
        dataSource={courses}
        rowKey="id"
        loading={loading}
        onChange={handleTableChange}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total,
          onChange: (page, pageSize) => fetchCourses(page, pageSize),
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      <CourseModal
        visible={modalVisible}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        initialValues={editingCourse}
        categories={categories}
        form={modalForm}
      />
    </div>
  )
}
