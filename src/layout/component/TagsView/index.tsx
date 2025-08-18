import style from '../../index.module.less'
import { Tabs, Dropdown } from 'antd'
import type { MenuProps } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '@/store/index'
import {
  delVisitedViews,
  delOtherVisitedViews,
  delAllVisitedViews,
} from '@/store/modules/tagsViewSlice'
import { useCallback } from 'react'
import { TabMenuType, ROUTERSENUM } from '@/enum/common'

const tabStyle = {
  height: 38,
}

const TabBar = ({ activeTab }: { activeTab: string }) => {
  const dispatch = useAppDispatch()
  const visitedViews = useAppSelector(state => state.tags.visitedViews)
  const navigate = useNavigate()
  // 当前右键的标签
  let active = ''
  const dropdownItems: MenuProps['items'] = [
    {
      key: TabMenuType.REFRESH,
      label: '刷新',
    },
    {
      key: TabMenuType.CLOSE,
      label: '关闭',
    },
    {
      key: TabMenuType.CLOSE_OTHER,
      label: '关闭其他',
    },
    {
      key: TabMenuType.CLOSE_ALL,
      label: '关闭全部',
    },
  ]

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    switch (Number(key)) {
      case TabMenuType.REFRESH:
        window.location.reload()
        break
      case TabMenuType.CLOSE:
        dispatch(delVisitedViews({ key: active, navigate }))
        break
      case TabMenuType.CLOSE_OTHER:
        dispatch(delOtherVisitedViews({ key: active, navigate }))
        break
      case TabMenuType.CLOSE_ALL:
        dispatch(delAllVisitedViews())
        navigate(ROUTERSENUM.HOME)
        break
    }
  }

  const items = visitedViews?.map(item => {
    return {
      key: item.key,
      label: (
        <Dropdown
          menu={{
            items: dropdownItems,
            onClick: handleMenuClick,
          }}
          trigger={['contextMenu']}
        >
          <Link to={item.key} onContextMenu={e => openContentMenu(item.key, e)}>
            {item.label}
          </Link>
        </Dropdown>
      ),
      closable: item.closable,
    }
  })

  const onEdit = useCallback(
    (targetKey: React.MouseEvent | React.KeyboardEvent | string, action: 'add' | 'remove') => {
      if (action === 'remove') {
        dispatch(delVisitedViews({ key: targetKey, navigate }))
      }
    },
    [dispatch, navigate]
  )

  const openContentMenu = (key: string, e: React.MouseEvent) => {
    e.preventDefault()
    active = key
  }

  return (
    <div className={style.tabHeader}>
      <Tabs
        hideAdd
        type='editable-card'
        activeKey={activeTab}
        items={items}
        tabBarStyle={tabStyle}
        onEdit={onEdit}
      />
    </div>
  )
}

export default TabBar
