import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, MessageSquare, Paperclip, Send } from 'lucide-react'
import Card from '../../components/common/Card'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'

export default function TicketDetailsPage() {
  const { id } = useParams()

  return (
    <div className="space-y-6">
      {/* Top back link */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/tickets" className="hover:text-slate-800 flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" /> Back to Tickets
        </Link>
        <span>/</span>
        <span className="font-mono text-slate-700">{id || 'TCK-1042'}</span>
      </div>

      {/* Ticket Header & Status */}
      <Card bodyClassName="p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                {id || 'TCK-1042'}
              </span>
              <Badge variant="warning">Open</Badge>
              <Badge variant="danger">Urgent</Badge>
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              Payment gateway webhook failing in staging
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Opened by Alex Morgan &bull; Project: E-Commerce Mobile App &bull; Nov 21, 2026
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 text-sm text-slate-700 leading-relaxed space-y-3">
          <p>
            When attempting to test charge callbacks from Stripe in the staging environment, the server returns a 500 internal server error.
          </p>
          <p>
            Please check the webhook signature verification logic in the staging backend environment.
          </p>
        </div>
      </Card>

      {/* Reply Box */}
      <Card title="Activity & Responses" bodyClassName="p-6 space-y-4">
        <div className="space-y-4">
          {/* Example Support Reply */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div className="h-8 w-8 rounded-full bg-pinakin-500 text-white flex items-center justify-center font-semibold text-xs shrink-0 shadow-xs">
              P
            </div>
            <div className="flex-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-800">Pinakin Engineering Support</span>
                <span className="text-xs text-slate-400">2 hours ago</span>
              </div>
              <p className="text-slate-600 mt-1">
                We have acknowledged this ticket and our backend engineers are currently checking the Stripe webhook signing secret on the staging cluster.
              </p>
            </div>
          </div>
        </div>

        {/* Input response box */}
        <div className="pt-4 border-t border-slate-100">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">
            Post an update
          </label>
          <textarea
            rows={3}
            placeholder="Type your reply or additional details here..."
            className="w-full text-sm rounded-lg border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
          />
          <div className="flex items-center justify-between mt-3">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 p-1"
            >
              <Paperclip className="h-4 w-4 text-slate-400" /> Attach files
            </button>
            <Button variant="primary" icon={Send}>
              Send Reply
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
