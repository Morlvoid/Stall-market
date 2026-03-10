import './globals.css'

export const metadata = {
  title: '摆摊网站',
  description: '展示各种创意摊位',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
      </body>
    </html>
  )
}