import React, { useState } from 'react'
import { User, Mail, Building, ShieldCheck, Check } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Card from '../../components/common/Card'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import Alert from '../../components/common/Alert'

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuth()
  const [name, setName] = useState(user?.name || 'Alex Morgan')
  const [email, setEmail] = useState(user?.email || 'alex.morgan@client.com')
  const [company, setCompany] = useState(user?.company || 'Acme Corporation')
  const [phone, setPhone] = useState('+1 (555) 234-5678')
  const [savedSuccess, setSavedSuccess] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    updateUserProfile({ name, email, company, phone })
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 3000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Client Profile</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your contact credentials and organization details.
        </p>
      </div>

      {savedSuccess && (
        <Alert
          type="success"
          message="Profile information updated successfully."
          onClose={() => setSavedSuccess(false)}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card bodyClassName="p-6 text-center">
          <div className="h-20 w-20 rounded-full bg-pinakin-500 text-white font-bold text-2xl flex items-center justify-center mx-auto shadow-md shadow-pinakin-900/20">
            {name ? name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h3 className="font-bold text-slate-900 text-base mt-4">{name}</h3>
          <p className="text-xs text-slate-500">{email}</p>
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-left text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400">Organization:</span>
              <span className="font-semibold">{company}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400">Role:</span>
              <span className="font-semibold">{user?.role || 'Client Member'}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400">Status:</span>
              <span className="text-emerald-600 font-semibold inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" /> Verified
              </span>
            </div>
          </div>
        </Card>

        {/* Edit Form */}
        <div className="md:col-span-2">
          <Card title="Personal Information" subtitle="Update your personal and organizational details">
            <form onSubmit={handleSave} className="space-y-4">
              <Input
                label="Full Name"
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Email Address"
                icon={Mail}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Company Name"
                  icon={Building}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
                <Input
                  label="Phone Number"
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
        </div>
      </div>
    </div>
  )
}
