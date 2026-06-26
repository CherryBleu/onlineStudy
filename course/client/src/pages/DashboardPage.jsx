import { useEffect, useState } from 'react'
import { Row, Col, Card, Statistic, Spin, message } from 'antd'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { dashboardAPI } from '../services/api'

const COLORS = ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#13c2c2', '#722ed1']

export default function DashboardPage() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      const response = await dashboardAPI.getDashboard()
      setData(response.data)
    } catch (error) {
      message.error('获取工作台数据失败')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Spin size="large" />
      </div>
    )
  }

  if (!data) {
    return <div>加载失败</div>
  }

  const { stats, charts } = data
  const coursePublishRate = stats.totalCourses ? Math.round((stats.publishedCourses / stats.totalCourses) * 100) : 0
  const studentActivityRate = stats.totalStudents ? Math.round((stats.activeStudents / stats.totalStudents) * 100) : 0

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1>工作台</h1>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="课程总数"
              value={stats.totalCourses}
              suffix={`/ 已发布 ${stats.publishedCourses}`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="学生总数"
              value={stats.totalStudents}
              suffix={`/ 活跃 ${stats.activeStudents}`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="课程发布率"
              value={coursePublishRate}
              suffix="%"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="学生活跃率"
              value={studentActivityRate}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      {/* 图表 */}
      <Row gutter={[16, 16]}>
        {/* 柱状图: 课程选课人数排行 */}
        <Col xs={24} lg={12}>
          <Card title="课程选课人数 TOP 8">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={charts.enrollment}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#1890ff" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* 折线图: 近 7 天学习活跃度 */}
        <Col xs={24} lg={12}>
          <Card title="近 7 天学习活跃度">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={charts.activity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="students" stroke="#1890ff" name="学习人数" />
                <Line yAxisId="right" type="monotone" dataKey="duration" stroke="#52c41a" name="学习时长(小时)" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* 饼图: 学生状态分布 */}
        <Col xs={24} lg={12}>
          <Card title="学生状态分布">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={charts.statusDist}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {charts.statusDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* 饼图: 课程分类分布 */}
        <Col xs={24} lg={12}>
          <Card title="课程分类分布">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={charts.categoryDist}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {charts.categoryDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
