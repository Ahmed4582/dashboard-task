import { configureStore } from '@reduxjs/toolkit'
import postsSlice from './slices/postsSlice'
import authSlice from './slices/authSlice'
import notificationSlice from './slices/notificationSlice'

export const store = configureStore({
  reducer: {
    posts: postsSlice,
    auth: authSlice,
    notifications: notificationSlice,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
