import { Outlet, useNavigate } from 'react-router-dom'
import { Suspense, useEffect } from 'react'
import { Layout } from 'antd'
import NavBar from './component/NavBar'
import TagsView from './component/TagsView'
const { Header, Sider, Content } = Layout
import style from './index.module.less'
import SideBar from './component/sideBar'
import Loading from '@/views/Loading'
import { Watermark } from 'antd'
import useNProgress from '@/hooks/useNProgress'
import { useActiveRouter } from './index'
import { useAppSelector } from '@/store'
const LayoutGlobal = () => {
  const token = useAppSelector(state => state.user.token)
  const navigate = useNavigate()
  useNProgress()
  const { activeParentKey, activeKey, activeTab } = useActiveRouter()
  useEffect(() => {
    if (!token) {
      navigate('/login', {
        replace: true,
      })
    }
  }, [token, navigate])

  return (
    <Layout className={style.layoutStyle}>
      <Sider className={style.siderStyle}>
        <SideBar activeParentKey={activeParentKey} activeKey={activeKey} />
      </Sider>
      <Layout>
        <Header className={style.headerStyle}>
          <NavBar />
          <TagsView activeTab={activeTab} />
        </Header>
        <Content className={style.contentStyle}>
          <Suspense fallback={<Loading />}>
            <Watermark content='Chow Yonken' style={{ width: '100%', height: '100%' }}>
              <Outlet />
            </Watermark>
          </Suspense>
        </Content>
      </Layout>
    </Layout>
  )
}

export default LayoutGlobal
