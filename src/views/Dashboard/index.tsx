import { memo } from 'react'
import dashboard from '@/assets/images/login-bg.jpg'

const Dashboard = memo(() => {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <img src={dashboard} style={{ width: '100%', height: '100%' }} />
    </div>
  )
})

export default Dashboard
