import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { fetchPosts } from '../../store/slices/postsSlice'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/Skeleton'
import { 
  BarChart3, 
  Users, 
  FileText, 
  TrendingUp, 
  Activity,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'

const DashboardOverview: React.FC = () => {
  const dispatch = useAppDispatch()
  const { posts, loading } = useAppSelector((state) => state.posts)

  useEffect(() => {
    if (posts.length === 0) {
      dispatch(fetchPosts(1))
    }
  }, [dispatch, posts.length])

  // Calculate statistics
  const totalPosts = posts.length
  const uniqueUsers = new Set(posts.map(post => post.userId)).size
  const avgTitleLength = posts.length > 0 
    ? Math.round(posts.reduce((sum, post) => sum + post.title.length, 0) / posts.length)
    : 0
  const avgBodyLength = posts.length > 0 
    ? Math.round(posts.reduce((sum, post) => sum + post.body.length, 0) / posts.length)
    : 0

  // Recent activity simulation
  const recentActivity = [
    { id: 1, action: 'Created', item: 'New Post', user: 'Admin', time: '2 minutes ago' },
    { id: 2, action: 'Updated', item: 'Post #15', user: 'Admin', time: '5 minutes ago' },
    { id: 3, action: 'Deleted', item: 'Post #8', user: 'Admin', time: '10 minutes ago' },
    { id: 4, action: 'Created', item: 'New Post', user: 'Admin', time: '15 minutes ago' },
  ]

  const statsCards = [
    {
      title: 'Total Posts',
      value: totalPosts,
      icon: FileText,
      description: 'All posts in the system',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Unique Users',
      value: uniqueUsers,
      icon: Users,
      description: 'Active content creators',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Avg Title Length',
      value: `${avgTitleLength} chars`,
      icon: TrendingUp,
      description: 'Average post title length',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Avg Content Length',
      value: `${avgBodyLength} chars`,
      icon: Activity,
      description: 'Average post content length',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Welcome Section Skeleton */}
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4 rounded" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Skeleton className="h-5 w-5" />
                <Skeleton className="h-5 w-32" />
              </div>
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Skeleton className="w-2 h-2 rounded-full" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Skeleton className="w-20 h-2 rounded-full" />
                      <Skeleton className="h-5 w-8 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Skeleton className="h-5 w-5" />
                <Skeleton className="h-5 w-32" />
              </div>
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <Skeleton className="h-4 w-4 rounded" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Skeleton */}
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-48" />
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-20 w-full rounded" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your posts today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Posts Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Posts by User</span>
            </CardTitle>
            <CardDescription>
              Distribution of posts across different users
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(() => {
                const userPostCounts = posts.reduce((acc, post) => {
                  acc[post.userId] = (acc[post.userId] || 0) + 1
                  return acc
                }, {} as Record<number, number>)
                
                const sortedUsers = Object.entries(userPostCounts)
                  .sort(([,a], [,b]) => b - a)
                  .slice(0, 5)
                
                return sortedUsers.map(([userId, count]) => (
                  <div key={userId} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium">User {userId}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(count / Math.max(...Object.values(userPostCounts))) * 100}%` }}
                        ></div>
                      </div>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  </div>
                ))
              })()}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>
              Latest actions performed in the system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    {activity.action === 'Created' && <FileText className="h-4 w-4 text-green-600" />}
                    {activity.action === 'Updated' && <Edit className="h-4 w-4 text-blue-600" />}
                    {activity.action === 'Deleted' && <Trash2 className="h-4 w-4 text-red-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {activity.action} {activity.item}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      by {activity.user} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks you can perform quickly
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button className="h-20 flex flex-col space-y-2" variant="outline">
              <FileText className="h-6 w-6" />
              <span>Create New Post</span>
            </Button>
            <Button className="h-20 flex flex-col space-y-2" variant="outline">
              <Eye className="h-6 w-6" />
              <span>View All Posts</span>
            </Button>
            <Button className="h-20 flex flex-col space-y-2" variant="outline">
              <BarChart3 className="h-6 w-6" />
              <span>View Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DashboardOverview
