import { useEffect, useState } from 'react'
import { useLocation, useMatches } from 'react-router-dom'
import { useAppDispatch } from '@/store'
import { addVisitedViews } from '@/store/modules/tagsViewSlice'

export function useActiveRouter() {
  const location = useLocation()
  const matches = useMatches()
  const dispatch = useAppDispatch()
  dispatch(
    addVisitedViews({
      key: location.pathname,
      label: (matches[matches.length - 1]?.data as any)?.title,
    })
  )

  // 当前活跃路由信息的父级路由信息
  const [activeParentKey, setActiveParentKey] = useState<string[]>(
    matches
      ?.filter((match, index) => {
        if (index === 0) return
        return match
      })
      ?.map(
        match =>
          `/${import.meta.env.VITE_APP_BASE_SYS_NAME}${match.pathname},${(match.data as { menuCode: string })?.menuCode},${(match.data as any)?.title}`
      )
  )

  // 当前活跃路由信息
  const [activeKey, setActiveKey] = useState<string>(
    `/${import.meta.env.VITE_APP_BASE_SYS_NAME}${location.pathname},${(matches[matches.length - 1]?.data as { menuCode: string })?.menuCode},${(matches[matches.length - 1]?.data as any)?.title}`
  )

  // 当前激活的tab
  const [activeTab, setActiveTab] = useState<string>(location.pathname)

  useEffect(() => {
    setActiveParentKey(
      matches
        ?.filter((match, index) => {
          if (index === 0) return
          return match
        })
        ?.map(
          match =>
            `/${import.meta.env.VITE_APP_BASE_SYS_NAME}${match.pathname},${(match.data as { menuCode: string })?.menuCode},${(match.data as any)?.title}`
        )
    )
    setActiveKey(
      `/${import.meta.env.VITE_APP_BASE_SYS_NAME}${location.pathname},${(matches[matches.length - 1]?.data as { menuCode: string })?.menuCode},${(matches[matches.length - 1]?.data as any)?.title}`
    )
    setActiveTab(location.pathname)
  }, [location, matches])

  return {
    activeParentKey,
    activeKey,
    activeTab,
  }
}
