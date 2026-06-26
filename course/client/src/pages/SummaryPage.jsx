import { useEffect, useState } from 'react'
import { Card, Spin, message } from 'antd'
import MarkdownIt from 'markdown-it'
import { summaryAPI } from '../services/api'

const md = new MarkdownIt({
  html: true,
  linkify: true,
})

export default function SummaryPage() {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSummary()
  }, [])

  const fetchSummary = async () => {
    try {
      setLoading(true)
      const response = await summaryAPI.getSummary()
      const htmlContent = md.render(response.data.content)
      setContent(htmlContent)
    } catch (error) {
      message.error('获取学习总结失败')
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

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1>学习总结</h1>
      </div>

      <Card>
        <div
          className="markdown-content"
          dangerouslySetInnerHTML={{ __html: content }}
          style={{
            lineHeight: '1.8',
            fontSize: '14px',
            color: '#333',
          }}
        />
      </Card>

      <style>{`
        .markdown-content h1 {
          font-size: 28px;
          font-weight: bold;
          margin: 24px 0 16px;
          border-bottom: 2px solid #1890ff;
          padding-bottom: 8px;
        }
        .markdown-content h2 {
          font-size: 22px;
          font-weight: bold;
          margin: 20px 0 12px;
        }
        .markdown-content h3 {
          font-size: 18px;
          font-weight: bold;
          margin: 16px 0 10px;
        }
        .markdown-content p {
          margin: 12px 0;
        }
        .markdown-content ul, .markdown-content ol {
          margin: 12px 0;
          padding-left: 24px;
        }
        .markdown-content li {
          margin: 8px 0;
        }
        .markdown-content code {
          background: #f5f5f5;
          padding: 2px 6px;
          border-radius: 3px;
          font-family: 'Monaco', 'Menlo', monospace;
          font-size: 13px;
        }
        .markdown-content pre {
          background: #f5f5f5;
          padding: 12px;
          border-radius: 4px;
          overflow-x: auto;
          margin: 12px 0;
        }
        .markdown-content pre code {
          background: none;
          padding: 0;
        }
        .markdown-content blockquote {
          border-left: 4px solid #1890ff;
          padding-left: 12px;
          margin: 12px 0;
          color: #666;
        }
        .markdown-content a {
          color: #1890ff;
          text-decoration: none;
        }
        .markdown-content a:hover {
          text-decoration: underline;
        }
        .markdown-content img {
          max-width: 100%;
          height: auto;
          margin: 12px 0;
          border-radius: 4px;
        }
        .markdown-content table {
          border-collapse: collapse;
          width: 100%;
          margin: 12px 0;
        }
        .markdown-content table th,
        .markdown-content table td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }
        .markdown-content table th {
          background: #fafafa;
          font-weight: bold;
        }
        .markdown-content hr {
          margin: 24px 0;
          border: none;
          border-top: 1px solid #ddd;
        }
      `}</style>
    </div>
  )
}
