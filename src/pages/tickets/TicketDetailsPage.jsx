import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  MessageSquare,
  Paperclip,
  Send,
  CheckCircle2,
  AlertTriangle,
  User,
  ShieldCheck,
  FileText,
  Download,
  CornerDownRight,
  Sparkles,
  ExternalLink,
} from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function TicketDetailsPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const toast = useToast()

  const [ticketStatus, setTicketStatus] = useState('Open')
  const [replyText, setReplyText] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Thread conversation messages
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Alex Morgan',
      role: 'Client (You)',
      avatar: 'AM',
      avatarBg: 'bg-slate-700 text-white',
      time: 'Nov 21, 2026 at 10:14 AM',
      content:
        'When attempting to test charge callbacks from Stripe in the staging environment, the server returns a 500 internal server error. This is blocking our checkout QA tests.',
      isStaff: false,
    },
    {
      id: 2,
      sender: 'Rajiv Sharma',
      role: 'Pinakin Solutions Architect',
      avatar: 'RS',
      avatarBg: 'bg-pinakin-500 text-white',
      time: 'Nov 21, 2026 at 10:38 AM',
      content:
        'Hello Alex, thank you for reporting this. We have isolated the issue to the webhook signature validation on the staging cluster. The endpoint was expecting the live signing secret instead of the test sandbox key.',
      isStaff: true,
    },
    {
      id: 3,
      sender: 'Devika Patel',
      role: 'Pinakin Backend Engineer',
      avatar: 'DP',
      avatarBg: 'bg-amber-600 text-white',
      time: 'Nov 21, 2026 at 11:05 AM',
      content:
        'We have patched the environment variable in the staging Kubernetes deployment and triggered a canary test. Could you please trigger another test payment in staging to confirm?',
      isStaff: true,
    },
  ])

  const attachments = [
    { name: 'stripe_error_log.json', size: '24.8 KB', date: 'Nov 21, 2026' },
    { name: 'checkout_request_payload.png', size: '412 KB', date: 'Nov 21, 2026' },
  ]

  const handleSendReply = (e) => {
    e.preventDefault()
    if (!replyText.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      const newMessage = {
        id: Date.now(),
        sender: user?.name || 'Alex Morgan',
        role: 'Client (You)',
        avatar: user?.name ? user.name.charAt(0).toUpperCase() : 'U',
        avatarBg: 'bg-slate-800 text-white',
        time: 'Just now',
        content: replyText,
        isStaff: false,
      }
      setMessages((prev) => [...prev, newMessage])
      setReplyText('')
      setIsSubmitting(false)
      toast.success('Your message has been posted to Pinakin engineering.', 'Reply Posted')
    }, 400)
  }

  const handleToggleResolve = () => {
    if (ticketStatus === 'Resolved') {
      setTicketStatus('Open')
      toast.info('Ticket reopened.', 'Status Updated')
    } else {
      setTicketStatus('Resolved')
      toast.success('Ticket marked as resolved!', 'Ticket Resolved')
    }
  }

  const handleDownloadFile = (fileName) => {
    toast.info(`Downloading attachment: ${fileName}`, 'File Download')
  }

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
          <Link
            to="/tickets"
            className="hover:text-slate-800 flex items-center gap-1 font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Tickets
          </Link>
          <span>/</span>
          <span className="font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
            {id || 'TCK-1042'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={ticketStatus === 'Resolved' ? 'secondary' : 'outline'}
            size="sm"
            onClick={handleToggleResolve}
          >
            <CheckCircle2 className="h-4 w-4 mr-1 text-emerald-600" />
            {ticketStatus === 'Resolved' ? 'Reopen Ticket' : 'Mark as Resolved'}
          </Button>
        </div>
      </div>

      {/* Main Grid: Thread (Left) and Metadata (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Ticket Header + Conversation Thread */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header Card */}
          <Card bodyClassName="p-6">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                {id || 'TCK-1042'}
              </span>
              <Badge
                variant={ticketStatus === 'Resolved' ? 'success' : 'warning'}
                dot
                pulse={ticketStatus !== 'Resolved'}
              >
                {ticketStatus}
              </Badge>
              <Badge variant="danger" dot>
                Urgent Priority
              </Badge>
              <span className="text-xs text-slate-400 font-medium">
                &bull; Billing / API Webhooks
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
              Payment gateway webhook failing in staging
            </h1>

            <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-slate-400" /> Opened on Nov 21, 2026 &bull; Project: E-Commerce Mobile Application
            </p>
          </Card>

          {/* Conversation Thread */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-pinakin-600" />
                <span>Conversation History ({messages.length})</span>
              </h3>
              <span className="text-[11px] text-slate-400">
                End-to-end encrypted client support channel
              </span>
            </div>

            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-5 rounded-2xl border transition-all duration-150 ${
                    msg.isStaff
                      ? 'bg-amber-50/30 border-pinakin-200/70 shadow-2xs'
                      : 'bg-white border-slate-200/80 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ${msg.avatarBg}`}
                      >
                        {msg.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">
                            {msg.sender}
                          </span>
                          {msg.isStaff && (
                            <span className="px-1.5 py-0.2 rounded-md bg-pinakin-500 text-white text-[10px] font-bold">
                              Pinakin Staff
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400 block">
                          {msg.role}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0 font-medium">
                      {msg.time}
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-10 space-y-2">
                    <p>{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Post Reply Form */}
          <Card bodyClassName="p-5">
            <form onSubmit={handleSendReply} className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <CornerDownRight className="h-3.5 w-3.5 text-pinakin-600" />
                  Post a Reply or Update
                </label>
                <span className="text-[11px] text-slate-400">
                  Markdown formatting supported
                </span>
              </div>

              <textarea
                rows={4}
                required
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your message, test results, or next steps for the engineering team..."
                className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 p-3.5 focus:outline-none focus:ring-2 focus:ring-pinakin-500 text-slate-800 placeholder-slate-400 transition-colors"
              />

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => toast.info('File upload attached to draft.', 'Attached')}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2 rounded-lg transition-colors"
                >
                  <Paperclip className="h-4 w-4 text-slate-400" />
                  <span>Attach logs or screenshot</span>
                </button>

                <Button
                  type="submit"
                  variant="primary"
                  icon={Send}
                  isLoading={isSubmitting}
                >
                  Send Reply
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Right Column: Ticket Metadata & Attachments */}
        <div className="space-y-6">
          {/* Metadata Card */}
          <Card title="Ticket Details" bodyClassName="p-5 space-y-4">
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-medium">Assigned Lead:</span>
                <span className="font-bold text-slate-800">Rajiv Sharma</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-medium">Project:</span>
                <span className="font-semibold text-slate-800 text-right">
                  E-Commerce Mobile App
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-medium">Response SLA:</span>
                <span className="text-emerald-700 font-bold inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> Met (24 min)
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-medium">Environment:</span>
                <span className="font-mono font-medium text-slate-700">
                  staging.pinakintech.cloud
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-slate-400 font-medium">Notification:</span>
                <span className="text-slate-700 font-medium">
                  Instant Email & SMS
                </span>
              </div>
            </div>
          </Card>

          {/* Attachments Card */}
          <Card title="Attachments (2)" bodyClassName="p-4 space-y-2">
            {attachments.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors"
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-pinakin-600 shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs font-semibold text-slate-800 truncate">
                      {file.name}
                    </p>
                    <p className="text-[10px] text-slate-400">{file.size}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadFile(file.name)}
                  title="Download File"
                  className="p-1.5 text-slate-400 hover:text-pinakin-600 hover:bg-white rounded-lg transition-colors"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            ))}
          </Card>

          {/* Support Guarantee Callout */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-pinakin-300/60 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-pinakin-800">
              <Sparkles className="h-4 w-4 text-pinakin-600" />
              <span>Priority Response Guarantee</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              This ticket is routed directly to the dedicated technical lead. Replies are monitored under Pinakin's 1-hour Critical SLA.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
