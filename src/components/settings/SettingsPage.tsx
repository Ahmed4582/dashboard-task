import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/Textarea'
import { Badge } from '@/components/ui/badge'
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Save,
  RefreshCw
} from 'lucide-react'

const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState({
    // Profile Settings
    profile: {
      name: 'Admin User',
      email: 'admin@example.com',
      bio: 'System Administrator',
      avatar: '',
      timezone: 'UTC+2'
    },
    // Notification Settings
    notifications: {
      email: true,
      push: true,
      sms: false,
      marketing: false,
      updates: true,
      security: true
    },
    // Privacy Settings
    privacy: {
      profileVisibility: 'public',
      dataSharing: false,
      analytics: true,
      cookies: true
    },
    // Appearance Settings
    appearance: {
      theme: 'dark',
      language: 'en',
      fontSize: 'medium',
      compactMode: false
    },
    // Security Settings
    security: {
      twoFactor: false,
      sessionTimeout: 30,
      loginAlerts: true,
      passwordExpiry: 90
    }
  })

  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
    // Show success notification
    console.log('Settings saved!')
  }

  const handleReset = () => {
    // Reset to default settings
    console.log('Settings reset!')
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield }
  ]

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={settings.profile.name}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              profile: { ...prev.profile, name: e.target.value }
            }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={settings.profile.email}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              profile: { ...prev.profile, email: e.target.value }
            }))}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Textarea
          id="bio"
          value={settings.profile.bio}
          onChange={(e) => setSettings(prev => ({
            ...prev,
            profile: { ...prev.profile, bio: e.target.value }
          }))}
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="timezone">Timezone</Label>
        <select
          id="timezone"
          value={settings.profile.timezone}
          onChange={(e) => setSettings(prev => ({
            ...prev,
            profile: { ...prev.profile, timezone: e.target.value }
          }))}
          className="w-full px-3 py-2 border border-input rounded-md bg-background"
        >
          <option value="UTC">UTC</option>
          <option value="UTC+1">UTC+1</option>
          <option value="UTC+2">UTC+2</option>
          <option value="UTC+3">UTC+3</option>
        </select>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Email Notifications</h4>
        {Object.entries(settings.notifications).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </Label>
              <p className="text-xs text-muted-foreground">
                {key === 'email' && 'Receive notifications via email'}
                {key === 'push' && 'Receive push notifications'}
                {key === 'sms' && 'Receive SMS notifications'}
                {key === 'marketing' && 'Receive marketing emails'}
                {key === 'updates' && 'Receive product updates'}
                {key === 'security' && 'Receive security alerts'}
              </p>
            </div>
            <input
              type="checkbox"
              checked={value as boolean}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                notifications: { ...prev.notifications, [key]: e.target.checked }
              }))}
              className="h-4 w-4 text-primary"
            />
          </div>
        ))}
      </div>
    </div>
  )

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Profile Visibility</Label>
          <select
            value={settings.privacy.profileVisibility}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              privacy: { ...prev.privacy, profileVisibility: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
            <option value="friends">Friends Only</option>
          </select>
        </div>

        {Object.entries(settings.privacy).filter(([key]) => key !== 'profileVisibility').map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </Label>
              <p className="text-xs text-muted-foreground">
                {key === 'dataSharing' && 'Allow data sharing with third parties'}
                {key === 'analytics' && 'Help improve the app with analytics'}
                {key === 'cookies' && 'Accept cookies for better experience'}
              </p>
            </div>
            <input
              type="checkbox"
              checked={value as boolean}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                privacy: { ...prev.privacy, [key]: e.target.checked }
              }))}
              className="h-4 w-4 text-primary"
            />
          </div>
        ))}
      </div>
    </div>
  )

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Theme</Label>
          <select
            value={settings.appearance.theme}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              appearance: { ...prev.appearance, theme: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label>Language</Label>
          <select
            value={settings.appearance.language}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              appearance: { ...prev.appearance, language: e.target.value }
            }))}
            className="w-full px-3 py-2 border border-input rounded-md bg-background"
          >
            <option value="en">English</option>
            <option value="ar">العربية</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Font Size</Label>
          <div className="flex space-x-2">
            {['small', 'medium', 'large'].map((size) => (
              <Button
                key={size}
                variant={settings.appearance.fontSize === size ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSettings(prev => ({
                  ...prev,
                  appearance: { ...prev.appearance, fontSize: size as 'small' | 'medium' | 'large' }
                }))}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Compact Mode</Label>
            <p className="text-xs text-muted-foreground">
              Use more compact spacing throughout the interface
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.appearance.compactMode}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              appearance: { ...prev.appearance, compactMode: e.target.checked }
            }))}
            className="h-4 w-4 text-primary"
          />
        </div>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Two-Factor Authentication</Label>
            <p className="text-xs text-muted-foreground">
              Add an extra layer of security to your account
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={settings.security.twoFactor ? 'default' : 'secondary'}>
              {settings.security.twoFactor ? 'Enabled' : 'Disabled'}
            </Badge>
            <Button size="sm" variant="outline">
              {settings.security.twoFactor ? 'Disable' : 'Enable'}
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Session Timeout (minutes)</Label>
          <Input
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
            }))}
            min="5"
            max="120"
          />
        </div>

        {Object.entries(settings.security).filter(([key]) => !['twoFactor', 'sessionTimeout'].includes(key)).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </Label>
              <p className="text-xs text-muted-foreground">
                {key === 'loginAlerts' && 'Get notified of new login attempts'}
                {key === 'passwordExpiry' && 'Days until password expires'}
              </p>
            </div>
            {key === 'passwordExpiry' ? (
              <Input
                type="number"
                value={value as number}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  security: { ...prev.security, [key]: parseInt(e.target.value) }
                }))}
                className="w-20"
                min="30"
                max="365"
              />
            ) : (
              <input
                type="checkbox"
                checked={value as boolean}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  security: { ...prev.security, [key]: e.target.checked }
                }))}
                className="h-4 w-4 text-primary"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'privacy':
        return renderPrivacySettings()
      case 'appearance':
        return renderAppearanceSettings()
      case 'security':
        return renderSecuritySettings()
      default:
        return renderProfileSettings()
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight flex items-center">
          <Settings className="h-8 w-8 mr-3 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        {/* Sidebar Navigation */}
        <Card>
          <CardContent className="p-0">
            <nav className="space-y-1 p-4">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-3" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="capitalize">{activeTab} Settings</span>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={handleReset}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button size="sm" onClick={handleSave} disabled={saving}>
                  {saving ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  Save Changes
                </Button>
              </div>
            </CardTitle>
            <CardDescription>
              {activeTab === 'profile' && 'Manage your personal information and profile settings'}
              {activeTab === 'notifications' && 'Configure how you receive notifications'}
              {activeTab === 'privacy' && 'Control your privacy and data sharing preferences'}
              {activeTab === 'appearance' && 'Customize the look and feel of the application'}
              {activeTab === 'security' && 'Manage your account security and authentication'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {renderTabContent()}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default SettingsPage
