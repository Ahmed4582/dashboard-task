import React, { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { createPost, updatePost, setSelectedPost } from '../../store/slices/postsSlice'
import { addNotification } from '../../store/slices/notificationSlice'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label' 
import { Textarea } from '@/components/ui/Textarea'

interface PostFormProps {
  onClose: () => void
}

const PostForm: React.FC<PostFormProps> = ({ onClose }) => {
  const dispatch = useAppDispatch()
  const { selectedPost } = useAppSelector((state) => state.posts)
  
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: 1,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const isEditing = !!selectedPost

  useEffect(() => {
    if (selectedPost) {
      setFormData({
        title: selectedPost.title,
        body: selectedPost.body,
        userId: selectedPost.userId,
      })
    }
  }, [selectedPost])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters'
    }
    
    if (!formData.body.trim()) {
      newErrors.body = 'Content is required'
    } else if (formData.body.length < 10) {
      newErrors.body = 'Content must be at least 10 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    
    try {
      if (isEditing && selectedPost) {
        await dispatch(updatePost({
          ...selectedPost,
          ...formData,
        })).unwrap()
        
        dispatch(addNotification({
          type: 'success',
          message: 'Post updated successfully!',
        }))
      } else {
        await dispatch(createPost(formData)).unwrap()
        
        dispatch(addNotification({
          type: 'success',
          message: 'Post created successfully!',
        }))
      }
      
      onClose()
    } catch (error) {
      console.error('Error submitting form:', error)
      dispatch(addNotification({
        type: 'error',
        message: isEditing ? 'Failed to update post' : 'Failed to create post',
      }))
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleClose = () => {
    dispatch(setSelectedPost(null))
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter post title"
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="body">Content</Label>
        <Textarea
          id="body"
          name="body"
          value={formData.body}
          onChange={handleChange}
          placeholder="Enter post content"
          rows={6}
        />
        {errors.body && (
          <p className="text-sm text-destructive">{errors.body}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="userId">User ID</Label>
        <Input
          id="userId"
          name="userId"
          type="number"
          value={formData.userId}
          onChange={handleChange}
        />
        <p className="text-sm text-muted-foreground">User ID for the post author</p>
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={handleClose}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
        >
          {loading ? 'Loading...' : (isEditing ? 'Update Post' : 'Create Post')}
        </Button>
      </div>
    </form>
  )
}

export default PostForm
