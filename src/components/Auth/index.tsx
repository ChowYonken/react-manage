import React from 'react'
import { useAppSelector } from '@/store'
import NotAuth from '@/views/NotAuth'
import storage from '@/utils/storage'

interface AuthProps {
  menuCode: string
  children: React.ReactNode // 显式声明 children 类型
}
// 权限守卫组件
const Auth: React.FC<AuthProps> = ({ children, menuCode }) => {
  const token = storage.get('token')
  const { flattenRoutes } = useAppSelector(state => state.user.userInfo)
  // 修复 退出登录后，权限守卫组件仍然显示 NotAuth
  if (!token) return null
  if (flattenRoutes?.some(item => item.menuCode === menuCode)) return children
  return <NotAuth />
}

export default Auth
