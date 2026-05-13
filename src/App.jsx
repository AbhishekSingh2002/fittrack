import React, { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from '@/routes/AppRoutes'
import useThemeStore from '@/store/themeStore'

export default function App() {
  const { isDark, initTheme } = useThemeStore()

  useEffect(() => {
    initTheme(isDark)
  }, [])

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
