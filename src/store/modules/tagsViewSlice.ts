import { createSlice } from '@reduxjs/toolkit'
import { TagViewsState } from '@/interfaces/tagViews'
import localStorage from 'redux-persist/lib/storage' // 默认使用localStorage
import { ROUTERSENUM } from '@/enum/common'

const initialState: TagViewsState = {
  visitedViews: [],
}

export const tagsViewSlice = createSlice({
  name: 'tagsView',
  initialState,
  reducers: {
    addVisitedViews: (state, { payload }) => {
      if (payload.key === '/') return
      if (state.visitedViews?.some(tab => tab.key === payload.key)) return
      state.visitedViews?.push({ ...payload, closable: true })
    },
    delVisitedViews: (state, { payload }) => {
      state.visitedViews = state.visitedViews?.filter(item => item.key !== payload.key)
      const latestView = state.visitedViews?.slice(-1)[0]
      if (latestView) {
        payload.navigate(latestView.key)
      } else {
        state.visitedViews?.push({ key: ROUTERSENUM.HOME, label: '首页', closable: false })
        payload.navigate(ROUTERSENUM.HOME)
      }
    },
    delAllVisitedViews: state => {
      state.visitedViews = []
      state.visitedViews.push({ key: ROUTERSENUM.HOME, label: '首页', closable: false })
    },
    delOtherVisitedViews: (state, { payload }) => {
      const currentTab = state.visitedViews?.find(item => item.key === payload.key)
      state.visitedViews = []
      state.visitedViews.push(currentTab as any)
      payload.navigate(payload.key)
    },
  },
})

export const persistConfigTag = {
  key: 'tag', // 可选，用于在localStorage中设置键名
  storage: localStorage, // 存储引擎，默认使用localStorage
  // 其他配置选项...
}

export const { addVisitedViews, delVisitedViews, delAllVisitedViews, delOtherVisitedViews } =
  tagsViewSlice.actions

export default tagsViewSlice.reducer
