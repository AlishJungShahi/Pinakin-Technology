import React from 'react'
import { FolderGit2, Ticket, CheckCircle2, Clock, Plus, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'

export default function DashboardPage() {
  const stats = [
    { label: 'Active Projects', value: '4', icon: FolderGit2, color: 'text-pinakin-600', bg: 'bg-pinakin-50' },
    { label: 'Open Tickets', value: '7', icon: Ticket, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Resolved Tickets', value: '28', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Avg. Response Time', value: '1.8 hrs', icon: Clock, color: 'text-sky-600', bg: 'bg-sky-50' },
  ]

  const activeProjects = [
    { id: 1, name: 'E-Commerce Mobile Application', progress: 78, status: 'In Development', deadline: 'Dec 15, 2026' },
    { id: 2, name: 'Cloud Infrastructure Migration', progress: 95, status: 'Testing & QA', deadline: 'Nov 30, 2026' },
    { id: 3, name: 'Customer Analytics Dashboard', progress: 42, status: 'In Development', deadline: 'Jan 10, 2027' },
  ]

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Client Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor your ongoing project delivery milestones and active support tickets.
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

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => {
          const Icon = s.icon
          return (
            <Card key={idx} bodyClassName="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{s.label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${s.bg}`}>
                  <Icon className={`h-6 w-6 ${s.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Active Projects Overview */}
      <Card
        title="Active Projects"
        subtitle="Current status and progress of your contracted deliverables"
        action={
          <span className="text-xs font-medium text-slate-400">
            Updated today
          </span>
        }
      >
        <div className="space-y-4">
          {activeProjects.map((project) => (
            <div
              key={project.id}
              className="p-4 rounded-lg border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{project.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Target Completion: {project.deadline}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="brand">{project.status}</Badge>
                  <span className="text-xs font-bold text-slate-700 w-10 text-right">{project.progress}%</span>
                </div>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mt-3">
                <div
                  className="bg-pinakin-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
