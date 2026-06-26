import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// 认证接口
export const authAPI = {
  login: (username, password) => 
    api.post('/auth/login', { username, password }),
  getMe: () => api.get('/auth/me'),
}

// 工作台接口
export const dashboardAPI = {
  getDashboard: () => api.get('/dashboard'),
}

// 课程接口
export const coursesAPI = {
  getCourses: (params) => api.get('/courses', { params }),
  getPublishedCourses: (params) => api.get('/courses', { params: { ...params, status: 'published' } }),
  getCategories: () => api.get('/courses/categories'),
  getCourse: (id) => api.get(`/courses/${id}`),
  createCourse: (data) => api.post('/courses', data),
  updateCourse: (id, data) => api.put(`/courses/${id}`, data),
  deleteCourse: (id) => api.delete(`/courses/${id}`),
  toggleCourseStatus: (id) => api.patch(`/courses/${id}/status`),
}

// 学生接口
export const studentsAPI = {
  getStudents: (params) => api.get('/students', { params }),
  getClasses: () => api.get('/students/classes'),
  getStudent: (id) => api.get(`/students/${id}`),
  createStudent: (data) => api.post('/students', data),
  updateStudent: (id, data) => api.put(`/students/${id}`, data),
  deleteStudent: (id) => api.delete(`/students/${id}`),
}

// 学习总结接口
export const summaryAPI = {
  getSummary: () => api.get('/summary'),
}

// 静态资源接口
export const staticAPI = {
  getFile: (path) => api.get(`/static/${path}`),
}

export default api
