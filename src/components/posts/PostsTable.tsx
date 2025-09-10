import React, { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { fetchPosts, setCurrentPage, setSelectedPost, deletePost } from '../../store/slices/postsSlice'
import { addNotification } from '../../store/slices/notificationSlice'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import TableSkeleton from '@/components/ui/TableSkeleton'
import type { Post } from '../../store/slices/postsSlice'

interface PostsTableProps {
  onEdit: (post: Post) => void
}

type Column = {
  key: keyof Post
  title: string
  render?: (value: Post[keyof Post], item: Post) => React.ReactNode
}

const PostsTable: React.FC<PostsTableProps> = ({ onEdit }) => {
  const dispatch = useAppDispatch()
  const { posts, loading, currentPage, totalPages, searchTerm } = useAppSelector((state) => state.posts)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.body.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page))
    dispatch(fetchPosts(page))
  }

  const handleEdit = (post: Post) => {
    dispatch(setSelectedPost(post))
    onEdit(post)
  }

  const confirmDelete = (id: number) => {
    setConfirmDeleteId(id)
  }

  const handleDeleteConfirmed = async () => {
    if (!confirmDeleteId) return
    try {
      setDeleting(true)
      await dispatch(deletePost(confirmDeleteId)).unwrap()
      dispatch(addNotification({
        type: 'success',
        message: 'Post deleted successfully!',
      }))
      setConfirmDeleteId(null)
    } catch (error) {
      console.error('Error deleting post:', error)
      dispatch(addNotification({
        type: 'error',
        message: 'Failed to delete post',
      }))
    } finally {
      setDeleting(false)
    }
  }

  const columns: Column[] = [
    {
      key: 'id' as keyof Post,
      title: 'ID',
      render: (value) => (
        <Badge variant="outline" className="font-mono">#{value as number}</Badge>
      ),
    },
    {
      key: 'title' as keyof Post,
      title: 'Title',
      render: (value, item) => (
        <div>
          <div className="font-medium text-foreground truncate max-w-xs" title={value as string}>
            {value as string}
          </div>
          <div className="text-sm text-muted-foreground">User ID: {item.userId}</div>
        </div>
      ),
    },
    {
      key: 'body' as keyof Post,
      title: 'Content',
      render: (value) => (
        <div className="text-sm text-muted-foreground truncate max-w-md" title={value as string}>
          {value as string}
        </div>
      ),
    },
    {
      key: 'actions' as keyof Post,
      title: 'Actions',
      render: (_: unknown, item: Post) => (
        <div className="flex space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit(item)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => confirmDelete(item.id)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ]

  if (loading) {
    return <TableSkeleton rows={5} columns={4} />
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Posts</CardTitle>
          <CardDescription>
            Manage and view all posts from the API
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column, index) => (
                  <TableHead key={index} className="px-4 py-3">{column.title}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPosts.map((item, index) => (
                <TableRow key={index} className="hover:bg-accent/40">
                  {columns.map((column, colIndex) => {
                    const value = item[column.key]
                    return (
                      <TableCell key={colIndex} className="px-4 py-3 align-top">
                        {column.render ? column.render(value, item) : (value as React.ReactNode)}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Enhanced Pagination */}
      {totalPages > 1 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Show:</span>
                  <select 
                    className="px-2 py-1 text-sm border rounded-md bg-background"
                    value={10}
                    onChange={(e) => {
                      // Page size functionality can be added later
                      console.log('Page size changed to:', e.target.value)
                    }}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                {/* First Page */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1 || loading}
                  className="hidden sm:flex"
                >
                  ««
                </Button>
                
                {/* Previous Page */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1 || loading}
                >
                  «
                </Button>
                
                {/* Page Numbers */}
                <div className="flex items-center space-x-1">
                  {(() => {
                    const pages = []
                    const maxVisiblePages = 5
                    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
                    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
                    
                    if (endPage - startPage + 1 < maxVisiblePages) {
                      startPage = Math.max(1, endPage - maxVisiblePages + 1)
                    }
                    
                    for (let i = startPage; i <= endPage; i++) {
                      pages.push(
                        <Button
                          key={i}
                          size="sm"
                          variant={i === currentPage ? "default" : "outline"}
                          onClick={() => handlePageChange(i)}
                          disabled={loading}
                          className="w-8 h-8 p-0"
                        >
                          {i}
                        </Button>
                      )
                    }
                    return pages
                  })()}
                </div>
                
                {/* Next Page */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages || loading}
                >
                  »
                </Button>
                
                {/* Last Page */}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages || loading}
                  className="hidden sm:flex"
                >
                  »»
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Delete confirmation dialog */}
      <Dialog open={confirmDeleteId !== null} onOpenChange={(open) => !open && setConfirmDeleteId(null)}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Delete post?</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground">
            This action cannot be undone. This will permanently delete the selected post.
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="destructive" loading={deleting} onClick={handleDeleteConfirmed}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default PostsTable
