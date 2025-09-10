import { createSlice } from '@reduxjs/toolkit'

export interface User {
  id: number
  username: string
  email: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
    },
    loginSuccess: (state, action) => {
      state.loading = false
      state.user = action.payload
      state.isAuthenticated = true
      // Store in localStorage
      localStorage.setItem('user', JSON.stringify(action.payload))
      localStorage.setItem('isAuthenticated', 'true')
    },
    loginFailure: (state) => {
      state.loading = false
      state.isAuthenticated = false
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem('user')
      localStorage.removeItem('isAuthenticated')
    },
    checkAuth: (state) => {
      const user = localStorage.getItem('user')
      const isAuthenticated = localStorage.getItem('isAuthenticated')
      if (user && isAuthenticated === 'true') {
        state.user = JSON.parse(user)
        state.isAuthenticated = true
      }
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, checkAuth } = authSlice.actions
export default authSlice.reducer
