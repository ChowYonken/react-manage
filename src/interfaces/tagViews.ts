import type { TabsProps, MenuProps } from 'antd'
import type { TabMenuType } from '@/enum/common'

export interface TagViewsState {
  visitedViews: TabsProps['items']
}

export interface TagViewsState {
  visitedViews: TabsProps['items']
}

// 使每个菜单项的 key 变为 TabMenuType（并保持可选性）
export type IMenuProps = (Omit<NonNullable<MenuProps['items']>[number], 'key'> & {
  key?: TabMenuType
})[]
