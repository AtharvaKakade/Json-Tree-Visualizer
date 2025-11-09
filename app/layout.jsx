import './globals.css'

export const metadata = {
  title: 'JSON Tree Visualizer',
  description: 'Visualize JSON into Interactive Trees',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}

