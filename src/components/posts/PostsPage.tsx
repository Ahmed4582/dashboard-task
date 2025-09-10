import React, { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { fetchPosts, setSearchTerm } from '../../store/slices/postsSlice'
import { setSelectedPost } from '../../store/slices/postsSlice'
import PostsTable from './PostsTable'
import PostForm from './PostForm'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const PostsPage: React.FC = () => {
  const dispatch = useAppDispatch()
  const { searchTerm, loading } = useAppSelector((state) => state.posts)
  
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    dispatch(fetchPosts(1))
  }, [dispatch])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(e.target.value))
  }

  const handleCreatePost = () => {
    dispatch(setSelectedPost(null))
    setIsModalOpen(true)
  }
  
  const handleEditPost = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    dispatch(setSelectedPost(null))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">Posts</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and view all posts from the API
          </p>
        </div>
        <div>
          <Button onClick={handleCreatePost} loading={loading} size="md" className="btn-gradient">
            Create New Post
          </Button>
        </div>
      </div>

        {/* Search and Actions */}
        <Card>
          <CardContent className="p-4 sm:p-6 sticky top-[56px] z-30 bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/80 border-b">
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 sm:space-x-4">
              <div className="flex-1">
                <Input
                  placeholder="Search posts by title or content..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full"
                />
              </div>
              <div className="flex items-center justify-between sm:justify-end space-x-4 text-sm text-muted-foreground">
                <span className="whitespace-nowrap">Total: {useAppSelector((state) => state.posts.posts.length)} posts</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Posts Table */}
        <PostsTable onEdit={handleEditPost} />

        {/* Create/Edit Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>
                {useAppSelector((state) => state.posts.selectedPost) ? 'Edit Post' : 'Create New Post'}
              </DialogTitle>
            </DialogHeader>
            <PostForm onClose={handleCloseModal} />
          </DialogContent>
        </Dialog>
      </div>
  )
}

export default PostsPage
