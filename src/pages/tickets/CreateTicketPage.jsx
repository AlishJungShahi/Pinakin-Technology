import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  UploadCloud,
  ArrowLeft,
  Send,
  FileText,
  X,
  AlertCircle,
  ShieldAlert,
  Sparkles,
  Info,
} from 'lucide-react'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import { useToast } from '../../context/ToastContext'

export default function CreateTicketPage() {
  const navigate = useNavigate()
  const toast = useToast()

  const [formData, setFormData] = useState({
    subject: '',
    project: 'E-Commerce Mobile Application',
    priority: 'Medium',
    category: 'Bug Report',
    description: '',
  })
  const [attachments, setAttachments] = useState([
    { name: 'staging_console_error.log', size: '18.4 KB' },
  ])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const priorityDescriptions = {
    Low: 'General non-blocking inquiries, UI tweaks, or documentation feedback.',
    Medium: 'Normal business impact; workarounds exist. (4-hour SLA)',
    High: 'Important feature degradation impacting sprint testing. (2-hour SLA)',
    Urgent: 'Critical blocker or staging/production downtime. (1-hour SLA)',
  }

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      const newFiles = files.map((f) => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
      }))
      setAttachments((prev) => [...prev, ...newFiles])
      toast.success(`${files.length} file(s) attached successfully!`, 'Files Added')
    }
  }

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.subject.trim() || !formData.description.trim()) {
      toast.error('Please fill in all required fields.', 'Validation Error')
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success(
        `Ticket created successfully! Pinakin triage has received your request.`,
        'Ticket Submitted'
      )
      navigate('/tickets')
    }, 600)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back button */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/tickets')}
          className="text-slate-500 hover:text-slate-800 text-xs sm:text-sm flex items-center gap-1 font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tickets
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Container (2 Columns) */}
        <div className="lg:col-span-2">
          <Card
            title="Create New Support Ticket"
            subtitle="Submit an inquiry or report an issue directly to Pinakin engineering"
            bodyClassName="p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Ticket Subject"
                placeholder="e.g. Issue with database connection in staging environment"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                    Contracted Project <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.project}
                    onChange={(e) =>
                      setFormData({ ...formData, project: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 py-2.5 px-3 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
                  >
                    <option value="E-Commerce Mobile Application">
                      E-Commerce Mobile Application
                    </option>
                    <option value="Cloud Infrastructure Migration">
                      Cloud Infrastructure Migration
                    </option>
                    <option value="Customer Analytics Dashboard">
                      Customer Analytics Dashboard
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                    Category <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 py-2.5 px-3 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
                  >
                    <option value="Bug Report">Bug Report</option>
                    <option value="Feature Request">Feature Request</option>
                    <option value="Performance / Infrastructure">
                      Performance / Infrastructure
                    </option>
                    <option value="Billing / General Inquiry">
                      Billing / General Inquiry
                    </option>
                  </select>
                </div>
              </div>

              {/* Priority Selection with SLA Explanations */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Urgency & Priority <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Low', 'Medium', 'High', 'Urgent'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setFormData({ ...formData, priority: p })}
                      className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                        formData.priority === p
                          ? 'border-pinakin-500 bg-pinakin-50 text-pinakin-800 shadow-2xs ring-1 ring-pinakin-500'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
                  <Info className="h-3 w-3 text-pinakin-600 shrink-0" />
                  <span>{priorityDescriptions[formData.priority]}</span>
                </p>
              </div>

              {/* Detailed Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                  Detailed Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Provide step-by-step reproduction steps, expected behavior, affected users, and relevant error messages..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full text-xs sm:text-sm rounded-xl border border-slate-300 p-3.5 focus:outline-none focus:ring-2 focus:ring-pinakin-500 text-slate-800"
                />
              </div>

              {/* Attachment Dropzone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                  File Attachments (Logs, Screenshots, Docs)
                </label>
                <label className="border-2 border-dashed border-slate-300 hover:border-pinakin-400 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-slate-50/50 block group">
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  <UploadCloud className="h-8 w-8 text-slate-400 group-hover:text-pinakin-500 mx-auto mb-2 transition-colors" />
                  <p className="text-xs sm:text-sm font-semibold text-slate-700">
                    Click to browse or drop files here
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    PNG, JPG, PDF, ZIP, LOG up to 25MB each
                  </p>
                </label>

                {/* Attached Files List */}
                {attachments.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2 px-3 bg-slate-100 rounded-lg text-xs"
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <FileText className="h-3.5 w-3.5 text-pinakin-600 shrink-0" />
                          <span className="font-medium text-slate-700 truncate">
                            {file.name}
                          </span>
                          <span className="text-slate-400 text-[10px]">
                            ({file.size})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeAttachment(idx)}
                          className="text-slate-400 hover:text-rose-600 p-0.5"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <Button variant="outline" onClick={() => navigate('/tickets')}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  icon={Send}
                  isLoading={isSubmitting}
                >
                  Submit Ticket
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Sidebar Hints & SLA Guarantees (1 Column) */}
        <div className="space-y-4">
          <Card title="Submission Guide" bodyClassName="p-5 space-y-3 text-xs">
            <div className="space-y-2 text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-800">
                Tips for rapid resolution:
              </p>
              <ul className="list-disc pl-4 space-y-1 text-slate-600">
                <li>Include exact staging URLs and request IDs.</li>
                <li>Attach console error logs and network screenshots.</li>
                <li>Specify if users are actively blocked.</li>
              </ul>
            </div>
          </Card>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 to-pinakin-500/5 border border-pinakin-200 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-pinakin-900">
              <Sparkles className="h-4 w-4 text-pinakin-600" />
              <span>Dedicated Triage Team</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Every ticket created is routed straight to your account solutions architect and on-call engineering leads.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
