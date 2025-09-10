import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

interface PostsState {
  posts: Post[]
  loading: boolean
  error: string | null
  currentPage: number
  totalPages: number
  searchTerm: string
  selectedPost: Post | null
}

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  searchTerm: '',
  selectedPost: null,
}

// Async thunks for API calls
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (page: number = 1) => {
    // Check if we have cached data
    const cachedData = localStorage.getItem('postsData')
    if (cachedData) {
      const parsedData = JSON.parse(cachedData)
      return { posts: parsedData, totalPages: Math.ceil(parsedData.length / 10) }
    }
    
    // If no cached data, fetch from API
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`)
    const data = await response.json()
    const totalCount = response.headers.get('X-Total-Count') || '100'
    
    // Cache the data
    localStorage.setItem('postsData', JSON.stringify(data))
    
    return { posts: data, totalPages: Math.ceil(parseInt(totalCount) / 10) }
  }
)

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (post: Omit<Post, 'id'>) => {
    // Generate a new ID for the post
    const newPost = {
      ...post,
      id: Date.now(), // Simple ID generation
    }
    
    // Update localStorage
    const cachedData = localStorage.getItem('postsData')
    if (cachedData) {
      const parsedData = JSON.parse(cachedData)
      parsedData.unshift(newPost)
      localStorage.setItem('postsData', JSON.stringify(parsedData))
    }
    
    return newPost
  }
)

export const updatePost = createAsyncThunk(
  'posts/updatePost',
  async (post: Post) => {
    // Update localStorage
    const cachedData = localStorage.getItem('postsData')
    if (cachedData) {
      const parsedData = JSON.parse(cachedData)
      const index = parsedData.findIndex((p: Post) => p.id === post.id)
      if (index !== -1) {
        parsedData[index] = post
        localStorage.setItem('postsData', JSON.stringify(parsedData))
      }
    }
    
    return post
  }
)

export const deletePost = createAsyncThunk(
  'posts/deletePost',
  async (id: number) => {
    // Update localStorage
    const cachedData = localStorage.getItem('postsData')
    if (cachedData) {
      const parsedData = JSON.parse(cachedData)
      const filteredData = parsedData.filter((p: Post) => p.id !== id)
      localStorage.setItem('postsData', JSON.stringify(filteredData))
    }
    
    return id
  }
)

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch posts
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false
        state.posts = action.payload.posts
        state.totalPages = action.payload.totalPages
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Failed to fetch posts'
      })
      // Create post
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload)
      })
      // Update post
      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.posts.findIndex(post => post.id === action.payload.id)
        if (index !== -1) {
          state.posts[index] = action.payload
        }
        if (state.selectedPost?.id === action.payload.id) {
          state.selectedPost = action.payload
        }
      })
      // Delete post
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(post => post.id !== action.payload)
        if (state.selectedPost?.id === action.payload) {
          state.selectedPost = null
        }
      })
  },
})

export const { setSearchTerm, setCurrentPage, setSelectedPost, clearError } = postsSlice.actions
export default postsSlice.reducer
