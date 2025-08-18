import { configureStore } from '@reduxjs/toolkit'
import userSlice, { persistConfigUser } from './modules/userSlice'
import tagsViewSlice, { persistConfigTag } from './modules/tagsViewSlice'
import { persistStore, persistReducer } from 'redux-persist'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'

const store = configureStore({
  reducer: {
    user: persistReducer<ReturnType<typeof userSlice>>(persistConfigUser as any, userSlice),
    tags: persistReducer<ReturnType<typeof tagsViewSlice>>(persistConfigTag, tagsViewSlice),
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false, // 关闭序列化检查（慎用！）
    }),
})
export const persistor = persistStore(store)
export default store

// 从 store 本身推断出 `RootState` 和 `AppDispatch` 类型
export type RootState = ReturnType<typeof store.getState>
// 推断出类型: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

// 在整个应用程序中使用，而不是简单的 `useDispatch` 和 `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// 添加一个等待持久化完成的函数
export function getPersistedState(): Promise<RootState> {
  return new Promise(resolve => {
    const unsubscribe = store.subscribe(() => {
      unsubscribe()
      resolve(store.getState())
    })
  })
}
