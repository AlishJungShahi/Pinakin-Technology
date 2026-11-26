import React, { useState } from 'react'
import {
  User,
  Mail,
  Building,
  ShieldCheck,
  Check,
  Lock,
  Bell,
  Laptop,
  Smartphone,
  KeyRound,
  Shield,
  Clock,
  Sparkles,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuth()
  const toast = useToast()

  const [activeTab, setActiveTab] = useState('general') // 'general' | 'security' | 'notifications'

  // Profile Information State
  const [name, setName] = useState(user?.name || 'Alish Shahi')
  const [email, setEmail] = useState(user?.email || 'alish@client.com')
  const [company, setCompany] = useState(user?.company || 'Pinakin Technology')
  const [phone, setPhone] = useState('+1 (555) 234-5678')
  const [roleTitle, setRoleTitle] = useState('VP of Product & Engineering')

  // Password State
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  })

  // Notification Preferences State
  const [notifSettings, setNotifSettings] = useState({
    ticketReplies: true,
    sprintMilestones: true,
    weeklyDigests: false,
    securityAlerts: true,
  })

  const handleSaveProfile = (e) => {
    e.preventDefault()
    updateUserProfile({ name, email, company, phone, role: roleTitle })
    toast.success('Your profile details have been saved.', 'Profile Updated')
  }

  const handlePasswordChange = (e) => {
    e.preventDefault()
    if (!passwords.current) {
      toast.error('Please enter your current password.', 'Error')
      return
    }
    if (passwords.newPass.length < 8) {
      toast.error('New password must be at least 8 characters long.', 'Error')
      return
    }
    if (passwords.newPass !== passwords.confirm) {
      toast.error('New passwords do not match.', 'Error')
      return
    }

    setPasswords({ current: '', newPass: '', confirm: '' })
    toast.success('Password changed successfully!', 'Security Updated')
  }

  const handleToggleNotif = (key) => {
    setNotifSettings((prev) => {
      const updated = { ...prev, [key]: !prev[key] }
      toast.info('Notification preferences updated.', 'Saved')
      return updated
    })
  }

  const activeSessions = [
    {
      device: 'Chrome on Windows 11',
      location: 'New York, US',
      ip: '192.168.1.104',
      time: 'Active now',
      current: true,
      icon: Laptop,
    },
    {
      device: 'Mobile App on iPhone 15 Pro',
      location: 'New York, US',
      ip: '10.0.0.42',
      time: '2 hours ago',
      current: false,
      icon: Smartphone,
    },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          Client Account & Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage your personal credentials, security keys, and communication preferences.
        </p>
      </div>

      {/* Profile Overview Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white shadow-xl shadow-slate-900/10 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-pinakin-600 to-amber-400 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
              {name ? name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold">{name}</h2>
                <Badge variant="brand" size="sm" dot>
                  Verified Client
                </Badge>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{email}</p>
              <p className="text-xs text-pinakin-400 font-semibold mt-1">
                {company} &bull; {roleTitle}
              </p>
            </div>
          </div>

          <div className="sm:text-right text-xs text-slate-400">
            <span className="block font-medium text-slate-300">
              Account Managed by:
            </span>
            <span className="text-pinakin-300 font-bold">
              Pinakin Enterprise Division
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center border-b border-slate-200 gap-6 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('general')}
          className={`pb-3 transition-colors relative flex items-center gap-2 ${
            activeTab === 'general'
              ? 'text-pinakin-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="h-4 w-4" />
          <span>General Profile</span>
          {activeTab === 'general' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-pinakin-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`pb-3 transition-colors relative flex items-center gap-2 ${
            activeTab === 'security'
              ? 'text-pinakin-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <KeyRound className="h-4 w-4" />
          <span>Security & Password</span>
          {activeTab === 'security' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-pinakin-500 rounded-full" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`pb-3 transition-colors relative flex items-center gap-2 ${
            activeTab === 'notifications'
              ? 'text-pinakin-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Bell className="h-4 w-4" />
          <span>Notifications</span>
          {activeTab === 'notifications' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-pinakin-500 rounded-full" />
          )}
        </button>
      </div>

      {/* Tab 1: General Info */}
      {activeTab === 'general' && (
        <Card
          title="Personal & Organization Details"
          subtitle="Keep your contact and organizational details updated for official delivery reports"
        >
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Work Email Address"
                icon={Mail}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Company Name"
                icon={Building}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
              <Input
                label="Job Title / Role"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Direct Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <Button type="submit" variant="primary" icon={Check}>
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Tab 2: Security & Passwords */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card
            title="Change Password"
            subtitle="Ensure your account is using a long, secure passphrase"
          >
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                icon={Lock}
                required
                value={passwords.current}
                onChange={(e) =>
                  setPasswords({ ...passwords, current: e.target.value })
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  icon={KeyRound}
                  required
                  value={passwords.newPass}
                  onChange={(e) =>
                    setPasswords({ ...passwords, newPass: e.target.value })
                  }
                  helperText="Minimum 8 characters with letters & numbers"
                />

                <Input
                  label="Confirm New Password"
                  type="password"
                  icon={KeyRound}
                  required
                  value={passwords.confirm}
                  onChange={(e) =>
                    setPasswords({ ...passwords, confirm: e.target.value })
                  }
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <Button type="submit" variant="primary">
                  Update Password
                </Button>
              </div>
            </form>
          </Card>

          {/* Active Sessions */}
          <Card
            title="Active Device Sessions"
            subtitle="Devices and browsers currently logged into your Pinakin portal"
          >
            <div className="divide-y divide-slate-100">
              {activeSessions.map((session, idx) => {
                const Icon = session.icon
                return (
                  <div
                    key={idx}
                    className="py-3 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">
                          {session.device}
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          {session.location} &bull; IP: {session.ip}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      {session.current ? (
                        <Badge variant="success" size="sm" dot pulse>
                          This Device
                        </Badge>
                      ) : (
                        <span className="text-slate-400 text-[11px]">
                          {session.time}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      )}

      {/* Tab 3: Notifications */}
      {activeTab === 'notifications' && (
        <Card
          title="Notification Preferences"
          subtitle="Choose what notifications you receive via email and portal banners"
        >
          <div className="divide-y divide-slate-100 text-xs sm:text-sm">
            {[
              {
                key: 'ticketReplies',
                title: 'Engineer Ticket Replies',
                desc: 'Receive instant notifications when a Pinakin engineer comments on your tickets.',
              },
              {
                key: 'sprintMilestones',
                title: 'Sprint Milestone Completions',
                desc: 'Alerts when a project milestone passes QA and is ready for client review.',
              },
              {
                key: 'weeklyDigests',
                title: 'Weekly Deliverables Digest',
                desc: 'A Monday morning summary of project progress, open bugs, and upcoming deadlines.',
              },
              {
                key: 'securityAlerts',
                title: 'Critical Security Notices',
                desc: 'Immediate notifications for new logins and infrastructure changes.',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="py-4 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 max-w-lg">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleNotif(item.key)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                    notifSettings[item.key] ? 'bg-pinakin-500' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      notifSettings[item.key] ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
