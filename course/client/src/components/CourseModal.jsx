import { useEffect } from 'react'
import { Form, Modal, Input, Select, InputNumber } from 'antd'

export default function CourseModal({ visible, onClose, onSubmit, initialValues, categories, form }) {
  useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue(initialValues)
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
      title={initialValues ? '编辑课程' : '新增课程'}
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
          label="课程名称"
          rules={[{ required: true, message: '请输入课程名称' }]}
        >
          <Input placeholder="请输入课程名称" />
        </Form.Item>

        <Form.Item
          name="description"
          label="课程描述"
        >
          <Input.TextArea placeholder="请输入课程描述" rows={4} />
        </Form.Item>

        <Form.Item
          name="instructor"
          label="讲师"
        >
          <Input placeholder="请输入讲师名称" />
        </Form.Item>

        <Form.Item
          name="category"
          label="分类"
        >
          <Select placeholder="请选择分类" allowClear>
            {categories.map((cat) => (
              <Select.Option key={cat} value={cat}>{cat}</Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="lesson_count"
          label="课时数"
          initialValue={0}
        >
          <InputNumber min={0} placeholder="请输入课时数" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="status"
          label="状态"
          rules={[{ required: true, message: '请选择状态' }]}
        >
          <Select placeholder="请选择状态">
            <Select.Option value="published">已发布</Select.Option>
            <Select.Option value="draft">草稿</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}
