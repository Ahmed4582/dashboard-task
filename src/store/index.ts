import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from '@reduxjs/toolkit'
import postsSlice from './slices/postsSlice'
import authSlice from './slices/authSlice'
import notificationSlice from './slices/notificationSlice'

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['posts', 'auth'], // Only persist posts and auth, not notifications
}

const rootReducer = combineReducers({
  posts: postsSlice,
  auth: authSlice,
  notifications: notificationSlice,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
