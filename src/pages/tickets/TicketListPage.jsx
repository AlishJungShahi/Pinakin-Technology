import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Plus, ChevronRight } from 'lucide-react'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import Input from '../../components/common/Input'

export default function TicketListPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const tickets = [
    {
      id: 'TCK-1042',
      title: 'Payment gateway webhook failing in staging',
      category: 'Billing / API',
      priority: 'Urgent',
      status: 'Open',
      createdDate: 'Nov 21, 2026',
      lastReply: '2 hours ago',
    },
    {
      id: 'TCK-1039',
      title: 'Update DNS records for new staging domain',
      category: 'Infrastructure',
      priority: 'Medium',
      status: 'In Progress',
      createdDate: 'Nov 19, 2026',
      lastReply: 'Yesterday',
    },
    {
      id: 'TCK-1031',
      title: 'Add export to CSV button in customer table',
      category: 'Feature Request',
      priority: 'Low',
      status: 'Resolved',
      createdDate: 'Nov 14, 2026',
      lastReply: '3 days ago',
    },
  ]

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'Urgent':
        return <Badge variant="danger">Urgent</Badge>
      case 'High':
        return <Badge variant="warning">High</Badge>
      case 'Medium':
        return <Badge variant="info">Medium</Badge>
      default:
        return <Badge variant="neutral">Low</Badge>
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open':
        return <Badge variant="warning">Open</Badge>
      case 'In Progress':
        return <Badge variant="brand">In Progress</Badge>
      case 'Resolved':
        return <Badge variant="success">Resolved</Badge>
      default:
        return <Badge variant="neutral">Closed</Badge>
    }
  }

  const filteredTickets = tickets.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Support Tickets</h1>
          <p className="text-sm text-slate-500 mt-1">
            Track, search, and manage your technical inquiries and support tickets.
          </p>
        </div>
        <Link to="/tickets/new">
          <Button variant="primary" icon={Plus}>
            New Ticket
          </Button>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <Card bodyClassName="p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by ticket ID or subject..."
              icon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm rounded-lg border border-slate-300 py-2.5 px-3 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-pinakin-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Ticket List Table */}
      <Card bodyClassName="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-6 py-3.5 font-semibold">Ticket ID & Subject</th>
                <th className="px-6 py-3.5 font-semibold">Category</th>
                <th className="px-6 py-3.5 font-semibold">Priority</th>
                <th className="px-6 py-3.5 font-semibold">Status</th>
                <th className="px-6 py-3.5 font-semibold">Last Activity</th>
                <th className="px-6 py-3.5 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTickets.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                    <Link
                      to={`/tickets/${t.id}`}
                      className="font-medium text-slate-900 hover:text-pinakin-600 block"
                    >
                      {t.title}
                    </Link>
                    <span className="text-xs font-mono text-slate-400 mt-0.5 block">
                      {t.id}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-xs">{t.category}</td>
                  <td className="px-6 py-4">{getPriorityBadge(t.priority)}</td>
                  <td className="px-6 py-4">{getStatusBadge(t.status)}</td>
                  <td className="px-6 py-4 text-xs text-slate-500">{t.lastReply}</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      to={`/tickets/${t.id}`}
                      className="inline-flex items-center text-xs font-medium text-pinakin-600 hover:text-pinakin-800"
                    >
                      View <ChevronRight className="h-4 w-4 ml-0.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
