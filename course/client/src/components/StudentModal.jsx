import { useEffect } from 'react'
import { Form, Modal, Input, Select } from 'antd'

export default function StudentModal({ visible, onClose, onSubmit, initialValues, classes, courses, form }) {
  useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue({
          ...initialValues,
          course_ids: initialValues.course_ids || [],
        })
      } else {
        form.resetFields()
      }
    }
  }, [visible, initialValues, form])

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      onSubmit(values)
      form.resetFields()
    } catch (error) {
      console.error('Form validation failed:', error)
    }
  }

  const handleCancel = () => {
    form.resetFields()
    onClose()
  }

  return (
    <Modal
      title={initialValues ? '编辑学生' : '新增学生'}
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      okText="保存"
      cancelText="取消"
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues || {}}
      >
        <Form.Item
          name="name"
          label="姓名"
          rules={[{ required: true, message: '请输入学生姓名' }]}
        >
          <Input placeholder="请输入学生姓名" />
        </Form.Item>

        <Form.Item
          name="student_no"
          label="学号"
          rules={[{ required: true, message: '请输入学号' }]}
        >
          <Input placeholder="请输入学号" />
        </Form.Item>

        <Form.Item
          name="class_name"
          label="班级"
        >
          <Select placeholder="请选择班级" allowClear>
            {classes.map((cls) => (
              <Select.Option key={cls} value={cls}>{cls}</Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="phone"
          label="手机号"
        >
          <Input placeholder="请输入手机号" />
        </Form.Item>

        <Form.Item
          name="email"
          label="邮箱"
        >
          <Input placeholder="请输入邮箱" type="email" />
        </Form.Item>

        <Form.Item
          name="status"
          label="状态"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select placeholder="请选择状态">
            <Select.Option value="active">活跃</Select.Option>
            <Select.Option value="inactive">非活跃</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="course_ids"
          label="选课"
        >
          <Select
            mode="multiple"
            placeholder="请选择课程"
            optionLabelProp="label"
          >
            {courses.map((course) => (
              <Select.Option key={course.id} value={course.id} label={course.name}>
                {course.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}
