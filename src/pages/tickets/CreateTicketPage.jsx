import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UploadCloud, ArrowLeft, Send } from 'lucide-react'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'

export default function CreateTicketPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    subject: '',
    project: 'E-Commerce Mobile Application',
    priority: 'Medium',
    category: 'Bug Report',
    description: '',
  })
  const [attachments, setAttachments] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // To be connected to backend axiosClient.post('/tickets', formData)
    setTimeout(() => {
      setIsSubmitting(false)
      navigate('/tickets')
    }, 600)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/tickets')}
          className="text-slate-500 hover:text-slate-800 text-sm flex items-center gap-1"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Tickets
        </button>
      </div>

      <Card
        title="Create New Support Ticket"
        subtitle="Fill in the details below to request technical assistance from Pinakin Technology"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Ticket Subject"
            placeholder="e.g. Issue with database connection in staging"
            required
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Related Project
              </label>
              <select
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                className="w-full text-sm rounded-lg border border-slate-300 py-2.5 px-3 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
              >
                <option value="E-Commerce Mobile Application">E-Commerce Mobile Application</option>
                <option value="Cloud Infrastructure Migration">Cloud Infrastructure Migration</option>
                <option value="Customer Analytics Dashboard">Customer Analytics Dashboard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full text-sm rounded-lg border border-slate-300 py-2.5 px-3 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full text-sm rounded-lg border border-slate-300 py-2.5 px-3 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
              >
                <option value="Bug Report">Bug Report</option>
                <option value="Feature Request">Feature Request</option>
                <option value="Performance / Infrastructure">Performance / Infrastructure</option>
                <option value="Billing / General Inquiry">Billing / General Inquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Detailed Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={5}
              placeholder="Provide step-by-step reproduction steps, expected behavior, and relevant logs..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full text-sm rounded-lg border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
            />
          </div>

          {/* Attachment Dropzone */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Attachments (Screenshots, logs, documents)
            </label>
            <div className="border-2 border-dashed border-slate-300 hover:border-pinakin-400 rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50/50">
              <UploadCloud className="h-8 w-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700">
                Click to upload or drag and drop files here
              </p>
              <p className="text-xs text-slate-400 mt-1">PNG, JPG, PDF, ZIP up to 25MB</p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="outline" onClick={() => navigate('/tickets')}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" icon={Send} isLoading={isSubmitting}>
              Submit Ticket
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
