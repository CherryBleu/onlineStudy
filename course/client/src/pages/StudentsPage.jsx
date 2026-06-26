import { useEffect, useState } from 'react'
import { Table, Button, Form, Input, Select, Space, message, Popconfirm, Tag } from 'antd'
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import { studentsAPI, coursesAPI } from '../services/api'
import StudentModal from '../components/StudentModal'

export default function StudentsPage() {
  const [students, setStudents] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [classes, setClasses] = useState([])
  const [courses, setCourses] = useState([])
  const [modalVisible, setModalVisible] = useState(false)
  const [editingStudent, setEditingStudent] = useState(null)
  const [searchForm] = Form.useForm()
  const [modalForm] = Form.useForm()

  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  })

  const [filters, setFilters] = useState({
    keyword: '',
    className: '',
    status: '',
  })

  useEffect(() => {
    fetchClasses()
    fetchCourses()
    fetchStudents()
  }, [])

  const fetchClasses = async () => {
    try {
      const response = await studentsAPI.getClasses()
      setClasses(response.data)
    } catch (error) {
      console.error('获取班级列表失败:', error)
    }
  }

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getPublishedCourses({ pageSize: 100 })
      setCourses(response.data.list)
    } catch (error) {
      console.error('获取课程列表失败:', error)
    }
  }

  const fetchStudents = async (pageNum = 1, pageSize = 10, filterObj = filters) => {
    try {
      setLoading(true)
      const response = await studentsAPI.getStudents({
        page: pageNum,
        pageSize,
        ...filterObj,
      })
      setStudents(response.data.list)
      setTotal(response.data.total)
      setPagination({ current: pageNum, pageSize })
    } catch (error) {
      message.error('获取学生列表失败')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (values) => {
    const newFilters = {
      keyword: values.keyword || '',
      className: values.className || '',
      status: values.status || '',
    }
    setFilters(newFilters)
    fetchStudents(1, pagination.pageSize, newFilters)
  }

  const handleAddStudent = () => {
    setEditingStudent(null)
    modalForm.resetFields()
    setModalVisible(true)
  }

  const handleEditStudent = (student) => {
    setEditingStudent(student)
    modalForm.setFieldsValue({
      ...student,
      course_ids: student.course_ids || [],
    })
    setModalVisible(true)
  }

  const handleDeleteStudent = async (id) => {
    try {
      await studentsAPI.deleteStudent(id)
      message.success('删除成功')
      fetchStudents(pagination.current, pagination.pageSize)
    } catch (error) {
      message.error('删除失败')
      console.error(error)
    }
  }

  const handleModalClose = () => {
    setModalVisible(false)
    setEditingStudent(null)
  }

  const handleModalSubmit = async (values) => {
    try {
      if (editingStudent) {
        await studentsAPI.updateStudent(editingStudent.id, values)
        message.success('更新成功')
      } else {
        await studentsAPI.createStudent(values)
        message.success('创建成功')
      }
      handleModalClose()
      fetchStudents(pagination.current, pagination.pageSize)
    } catch (error) {
      message.error(error.response?.data?.msg || '操作失败')
      console.error(error)
    }
  }

  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      width: 120,
      render: (text) => <span style={{ fontWeight: 'bold' }}>{text}</span>,
    },
    {
      title: '学号',
      dataIndex: 'student_no',
      width: 120,
      render: (text) => <Tag color="purple">{text}</Tag>,
    },
    {
      title: '班级',
      dataIndex: 'class_name',
      width: 140,
    },
    {
      title: '联系方式',
      dataIndex: 'phone',
      width: 130,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      width: 180,
      render: (text) => <span style={{ fontSize: '12px', color: '#999' }}>{text}</span>,
    },
    {
      title: '已选课程',
      dataIndex: 'course_ids',
      width: 120,
      render: (courseIds) => courseIds?.length || 0,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'orange'}>
          {status === 'active' ? '活跃' : '非活跃'}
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
            icon={<EditOutlined />}
            onClick={() => handleEditStudent(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="删除学生"
            description="确定要删除这个学生吗？"
            onConfirm={() => handleDeleteStudent(record.id)}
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
        <h1>学生管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddStudent}>
          新增学生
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
            <Input placeholder="搜索姓名/学号" />
          </Form.Item>
          <Form.Item name="className" style={{ flex: '0 1 150px', marginBottom: 0 }}>
            <Select placeholder="按班级筛选" allowClear>
              {classes.map((cls) => (
                <Select.Option key={cls} value={cls}>{cls}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="status" style={{ flex: '0 1 150px', marginBottom: 0 }}>
            <Select placeholder="按状态筛选" allowClear>
              <Select.Option value="active">活跃</Select.Option>
              <Select.Option value="inactive">非活跃</Select.Option>
            </Select>
          </Form.Item>
          <Button type="primary" htmlType="submit">
            搜索
          </Button>
        </div>
      </Form>

      <Table
        columns={columns}
        dataSource={students}
        rowKey="id"
        loading={loading}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total,
          onChange: (page, pageSize) => fetchStudents(page, pageSize),
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条`,
        }}
      />

      <StudentModal
        visible={modalVisible}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
        initialValues={editingStudent}
        classes={classes}
        courses={courses}
        form={modalForm}
      />
    </div>
  )
}
