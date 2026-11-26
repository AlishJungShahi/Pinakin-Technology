import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, AlertCircle, ArrowRight, Sparkles } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Alert from '../../components/common/Alert'
import logo from '../../assets/pinakin_logo_final.png'

export default function LoginPage() {
  const [email, setEmail] = useState('client@pinakintech.com')
  const [password, setPassword] = useState('password123')
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const validate = () => {
    const errs = {}
    if (!email.trim()) {
      errs.email = 'Email address is required'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email address'
    }

    if (!password) {
      errs.password = 'Password is required'
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters'
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    if (!validate()) return

    setIsSubmitting(true)
    const result = await login(email, password)
    setIsSubmitting(false)

    if (result.success) {
      toast.success(
        `Welcome back, ${result.user?.name || 'Client'}!`,
        'Authenticated'
      )
      navigate(from, { replace: true })
    } else {
      setServerError(result.error)
      toast.error(result.error, 'Authentication Failed')
    }
  }

  const fillDemoCreds = () => {
    setEmail('client@pinakintech.com')
    setPassword('password123')
    toast.info('Filled demo credentials.', 'Credentials Auto-Filled')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/40 p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Brand Header with Pinakin Logo */}
        <div className="px-8 pt-8 pb-6 bg-slate-950 text-white text-center border-b border-slate-800">
          <div className="flex justify-center mb-3">
            <img
              src={logo}
              alt="Pinakin Technology"
              className="h-16 w-auto object-contain max-w-[220px]"
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">Client Portal</h1>
          <p className="text-xs text-slate-400 mt-1">
            Sign in to manage your company projects and support tickets
          </p>
        </div>

        {/* Form Body */}
        <div className="p-8">
          {serverError && (
            <Alert
              type="danger"
              message={serverError}
              className="mb-6"
              onClose={() => setServerError('')}
            />
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
            />

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-slate-300 text-pinakin-600 focus:ring-pinakin-500"
                />
                Remember me
              </label>
              <a href="#forgot" className="font-medium text-pinakin-600 hover:text-pinakin-700">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isSubmitting}
            >
              Sign In to Portal
            </Button>
          </form>

          {/* Quick Demo Credentials helper */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500">Development Demo Access</span>
              <button
                type="button"
                onClick={fillDemoCreds}
                className="text-[11px] font-semibold text-pinakin-600 hover:text-pinakin-700 underline"
              >
                Auto-fill
              </button>
            </div>
            <div
              onClick={fillDemoCreds}
              className="cursor-pointer group hover:border-pinakin-400 inline-block bg-pinakin-50/60 border border-pinakin-200/80 rounded-xl p-2.5 text-xs text-slate-700 font-mono text-left w-full transition-colors"
            >
              <div>Email: <span className="text-pinakin-700 font-semibold">client@pinakintech.com</span></div>
              <div>Pass: <span className="text-pinakin-700 font-semibold">password123</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
