import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Plus,
  ChevronRight,
  Filter,
  Copy,
  LayoutList,
  LayoutGrid,
  Clock,
  User,
  MessageSquare,
  Sparkles,
  RotateCcw,
} from 'lucide-react'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import Input from '../../components/common/Input'
import { useToast } from '../../context/ToastContext'

export default function TicketListPage() {
  const toast = useToast()

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [priorityFilter, setPriorityFilter] = useState('ALL')
  const [viewMode, setViewMode] = useState('table') // 'table' | 'cards'

  const tickets = [
    {
      id: 'TCK-1042',
      title: 'Payment gateway webhook failing in staging',
      project: 'E-Commerce Mobile Application',
      category: 'Billing / API',
      priority: 'Urgent',
      status: 'Open',
      createdDate: 'Nov 21, 2026',
      lastReply: '25 min ago',
      assignedTo: 'Rajiv Sharma',
      repliesCount: 4,
    },
    {
      id: 'TCK-1039',
      title: 'Update DNS records for new staging domain',
      project: 'Cloud Infrastructure Migration',
      category: 'Infrastructure',
      priority: 'Medium',
      status: 'In Progress',
      createdDate: 'Nov 19, 2026',
      lastReply: '3 hours ago',
      assignedTo: 'Devika Patel',
      repliesCount: 2,
    },
    {
      id: 'TCK-1035',
      title: 'Optimize product list database query performance',
      project: 'E-Commerce Mobile Application',
      category: 'Performance',
      priority: 'High',
      status: 'In Progress',
      createdDate: 'Nov 17, 2026',
      lastReply: 'Yesterday',
      assignedTo: 'Aakash Mehta',
      repliesCount: 6,
    },
    {
      id: 'TCK-1031',
      title: 'Add export to CSV button in customer table',
      project: 'Customer Analytics Dashboard',
      category: 'Feature Request',
      priority: 'Low',
      status: 'Resolved',
      createdDate: 'Nov 14, 2026',
      lastReply: '3 days ago',
      assignedTo: 'Devika Patel',
      repliesCount: 3,
    },
    {
      id: 'TCK-1028',
      title: 'Mobile app crash on iOS 18 Bluetooth sync',
      project: 'E-Commerce Mobile Application',
      category: 'Bug Report',
      priority: 'High',
      status: 'Open',
      createdDate: 'Nov 11, 2026',
      lastReply: '4 days ago',
      assignedTo: 'Rajiv Sharma',
      repliesCount: 5,
    },
  ]

  const copyTicketId = (e, id) => {
    e.stopPropagation()
    e.preventDefault()
    navigator.clipboard?.writeText(id)
    toast.success(`Ticket ${id} copied to clipboard!`, 'ID Copied')
  }

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'Urgent':
        return (
          <Badge variant="danger" dot pulse>
            Urgent
          </Badge>
        )
      case 'High':
        return (
          <Badge variant="warning" dot>
            High
          </Badge>
        )
      case 'Medium':
        return (
          <Badge variant="info" dot>
            Medium
          </Badge>
        )
      default:
        return <Badge variant="neutral">Low</Badge>
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open':
        return (
          <Badge variant="warning" dot pulse>
            Open
          </Badge>
        )
      case 'In Progress':
        return (
          <Badge variant="brand" dot pulse>
            In Progress
          </Badge>
        )
      case 'Resolved':
        return (
          <Badge variant="success" dot>
            Resolved
          </Badge>
        )
      default:
        return <Badge variant="neutral">Closed</Badge>
    }
  }

  const filteredTickets = tickets.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter
    const matchesPriority =
      priorityFilter === 'ALL' || t.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  const resetFilters = () => {
    setSearchQuery('')
    setStatusFilter('ALL')
    setPriorityFilter('ALL')
  }

  const statusCounts = {
    ALL: tickets.length,
    Open: tickets.filter((t) => t.status === 'Open').length,
    'In Progress': tickets.filter((t) => t.status === 'In Progress').length,
    Resolved: tickets.filter((t) => t.status === 'Resolved').length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Support Tickets
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track inquiries, check engineer updates, and open technical tickets.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/tickets/new">
            <Button variant="primary" icon={Plus}>
              Submit New Ticket
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Filter Status Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {['ALL', 'Open', 'In Progress', 'Resolved'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 flex items-center gap-2 ${
              statusFilter === st
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <span>{st === 'ALL' ? 'All Tickets' : st}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                statusFilter === st
                  ? 'bg-slate-700 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {statusCounts[st] || 0}
            </span>
          </button>
        ))}
      </div>

      {/* Search & Filter Toolbar */}
      <Card bodyClassName="p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex-1 max-w-lg">
            <Input
              placeholder="Search by ID, keyword, project or category..."
              icon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Priority Filter */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="text-xs rounded-lg border border-slate-300 py-2.5 px-3 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-pinakin-500 font-medium"
            >
              <option value="ALL">All Priorities</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-50">
              <button
                onClick={() => setViewMode('table')}
                title="Table View"
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'table'
                    ? 'bg-white shadow-xs text-pinakin-600'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <LayoutList className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('cards')}
                title="Cards View"
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-white shadow-xs text-pinakin-600'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>

            {(searchQuery || statusFilter !== 'ALL' || priorityFilter !== 'ALL') && (
              <button
                onClick={resetFilters}
                className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 font-medium px-2 py-1"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Ticket List View (Table or Cards) */}
      {filteredTickets.length === 0 ? (
        <Card bodyClassName="p-12 text-center">
          <div className="h-12 w-12 rounded-2xl bg-amber-50 text-pinakin-600 flex items-center justify-center mx-auto mb-3">
            <Search className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">
            No matching support tickets found
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search criteria or resetting filters to see all tickets.
          </p>
          <div className="mt-4">
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        </Card>
      ) : viewMode === 'table' ? (
        <Card bodyClassName="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/80 text-slate-500 text-[11px] uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5 font-bold">Ticket & Project</th>
                  <th className="px-6 py-3.5 font-bold">Category</th>
                  <th className="px-6 py-3.5 font-bold">Priority</th>
                  <th className="px-6 py-3.5 font-bold">Status</th>
                  <th className="px-6 py-3.5 font-bold">Assigned Lead</th>
                  <th className="px-6 py-3.5 font-bold">Last Activity</th>
                  <th className="px-6 py-3.5 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTickets.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-amber-50/20 transition-colors group cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/tickets/${t.id}`}
                          className="font-bold text-slate-900 group-hover:text-pinakin-600 transition-colors block text-sm"
                        >
                          {t.title}
                        </Link>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={(e) => copyTicketId(e, t.id)}
                          title="Click to copy ticket ID"
                          className="font-mono text-[11px] font-semibold text-slate-400 hover:text-pinakin-600 flex items-center gap-1 bg-slate-100 hover:bg-slate-200/80 px-1.5 py-0.5 rounded transition-colors"
                        >
                          {t.id}
                          <Copy className="h-2.5 w-2.5 opacity-60" />
                        </button>
                        <span className="text-xs text-slate-400">&bull;</span>
                        <span className="text-xs text-slate-500 font-medium">
                          {t.project}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-xs font-medium">
                      {t.category}
                    </td>
                    <td className="px-6 py-4">{getPriorityBadge(t.priority)}</td>
                    <td className="px-6 py-4">{getStatusBadge(t.status)}</td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <div className="h-5 w-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px] font-bold">
                          {t.assignedTo.charAt(0)}
                        </div>
                        <span>{t.assignedTo}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500 font-medium">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        <span>{t.lastReply}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        to={`/tickets/${t.id}`}
                        className="inline-flex items-center text-xs font-bold text-pinakin-600 hover:text-pinakin-800 transition-colors"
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
      ) : (
        /* Cards / Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTickets.map((t) => (
            <Card
              key={t.id}
              className="hover:border-pinakin-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              bodyClassName="p-5 flex flex-col h-full"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <button
                    onClick={(e) => copyTicketId(e, t.id)}
                    className="font-mono text-xs font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
                  >
                    {t.id} <Copy className="h-2.5 w-2.5 opacity-60" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {getPriorityBadge(t.priority)}
                    {getStatusBadge(t.status)}
                  </div>
                </div>

                <Link
                  to={`/tickets/${t.id}`}
                  className="font-bold text-slate-900 hover:text-pinakin-600 block text-sm leading-snug line-clamp-2 mt-1"
                >
                  {t.title}
                </Link>

                <p className="text-xs text-slate-400 mt-1 font-medium">
                  {t.project}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  <span>{t.assignedTo}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <MessageSquare className="h-3 w-3" /> {t.repliesCount}
                  </span>
                  <Link
                    to={`/tickets/${t.id}`}
                    className="font-bold text-pinakin-600 hover:text-pinakin-800"
                  >
                    Details &rarr;
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
