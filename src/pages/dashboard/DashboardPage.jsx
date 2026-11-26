import React, { useState } from 'react'
import {
  FolderGit2,
  Ticket,
  CheckCircle2,
  Clock,
  Plus,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Calendar,
  Users,
  ShieldCheck,
  Code2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Badge from '../../components/common/Badge'
import Modal from '../../components/common/Modal'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function DashboardPage() {
  const { user } = useAuth()
  const toast = useToast()

  const [selectedProject, setSelectedProject] = useState(null)

  // KPI Metrics with trends
  const stats = [
    {
      label: 'Active Projects',
      value: '3',
      subtext: 'All milestones on schedule',
      trend: '+1 this quarter',
      trendUp: true,
      icon: FolderGit2,
      color: 'text-pinakin-600',
      bg: 'bg-pinakin-50',
      border: 'border-pinakin-100',
    },
    {
      label: 'Open Tickets',
      value: '4',
      subtext: '2 in active engineering review',
      trend: 'Avg. reply 1.2 hrs',
      trendUp: true,
      icon: Ticket,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100',
    },
    {
      label: 'Resolved Deliverables',
      value: '34',
      subtext: 'Sprints & support items',
      trend: '99.4% satisfaction',
      trendUp: true,
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      label: 'Client SLA Health',
      value: '100%',
      subtext: 'Enterprise tier guarantee',
      trend: 'Zero downtime',
      trendUp: true,
      icon: ShieldCheck,
      color: 'text-sky-600',
      bg: 'bg-sky-50',
      border: 'border-sky-100',
    },
  ]

  // Detailed Projects
  const activeProjects = [
    {
      id: 1,
      name: 'E-Commerce Mobile Application',
      category: 'Mobile & Cloud API',
      description:
        'Cross-platform iOS and Android retail application with real-time cart synchronization, Stripe payments, and loyalty program.',
      progress: 82,
      status: 'In Development',
      badgeVariant: 'brand',
      deadline: 'Dec 15, 2026',
      lead: 'Rajiv Sharma',
      leadRole: 'Lead Architect',
      stack: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
      milestones: [
        { title: 'UX & System Architecture', done: true },
        { title: 'Product Catalog & Cart API', done: true },
        { title: 'Payment Gateway & Checkout', done: true },
        { title: 'Beta Testing & App Store QA', done: false },
      ],
    },
    {
      id: 2,
      name: 'Cloud Infrastructure & Database Migration',
      category: 'DevOps & Architecture',
      description:
        'Zero-downtime database replication, Kubernetes cluster hardening, and automated CI/CD deployment pipelines on AWS.',
      progress: 95,
      status: 'Final QA & Testing',
      badgeVariant: 'warning',
      deadline: 'Nov 30, 2026',
      lead: 'Devika Patel',
      leadRole: 'DevOps Specialist',
      stack: ['Terraform', 'Kubernetes', 'Docker', 'AWS RDS'],
      milestones: [
        { title: 'VPC & Security Group Hardening', done: true },
        { title: 'Database Replication Setup', done: true },
        { title: 'Failover & Disaster Recovery Test', done: true },
        { title: 'Production Cutover Verification', done: false },
      ],
    },
    {
      id: 3,
      name: 'Customer Analytics & Reporting Engine',
      category: 'Data Engineering & Web',
      description:
        'Interactive business intelligence dashboard with custom exportable reports, cohort retention tracking, and sales analytics.',
      progress: 45,
      status: 'In Development',
      badgeVariant: 'info',
      deadline: 'Jan 20, 2027',
      lead: 'Aakash Mehta',
      leadRole: 'Fullstack Engineer',
      stack: ['React.js', 'FastAPI', 'ClickHouse', 'Tailwind'],
      milestones: [
        { title: 'Data Schema & Pipeline Design', done: true },
        { title: 'Aggregated Metrics Endpoints', done: true },
        { title: 'Interactive Chart Components', done: false },
        { title: 'Automated CSV/PDF Exporter', done: false },
      ],
    },
  ]

  // Live Activity Log
  const activities = [
    {
      id: 1,
      type: 'ticket',
      title: 'Engineer reply on #TCK-1042',
      detail: 'Webhook SSL cert reissued in staging; testing payment verification.',
      time: '25 min ago',
      author: 'Rajiv Sharma',
    },
    {
      id: 2,
      type: 'milestone',
      title: 'Milestone marked complete',
      detail: 'Database Replication Setup passed integrity checks on AWS.',
      time: '3 hours ago',
      author: 'Devika Patel',
    },
    {
      id: 3,
      type: 'ticket',
      title: 'New support request opened',
      detail: 'DNS staging record configuration submitted by Alex Morgan.',
      time: 'Yesterday',
      author: 'Alex Morgan',
    },
  ]

  const handleRequestSprintReview = () => {
    toast.success(
      'Sprint review request sent to Pinakin Solutions Team. We will contact you within 2 business hours.',
      'Request Received'
    )
  }

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 p-6 sm:p-8 text-white shadow-xl shadow-slate-900/10 border border-slate-800">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-pinakin-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pinakin-500/20 border border-pinakin-500/30 text-pinakin-300 text-xs font-semibold tracking-wide">
              <Sparkles className="h-3.5 w-3.5 text-pinakin-400" />
              <span>Pinakin Managed Services</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome to your Client Portal, {user?.name?.split(' ')[0] || 'Client'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Track contract milestones, check code delivery progress, and submit priority technical support tickets in real-time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link to="/tickets/new">
              <Button variant="primary" icon={Plus} size="md">
                Create Support Ticket
              </Button>
            </Link>
            <Button
              variant="outline"
              size="md"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white"
              onClick={handleRequestSprintReview}
            >
              Request Sprint Sync
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => {
          const Icon = s.icon
          return (
            <div
              key={idx}
              className={`p-5 rounded-2xl bg-white border ${s.border} shadow-xs hover:shadow-md transition-all duration-200 group`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {s.label}
                </span>
                <div
                  className={`p-2.5 rounded-xl ${s.bg} group-hover:scale-110 transition-transform duration-200`}
                >
                  <Icon className={`h-5 w-5 ${s.color}`} />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {s.value}
                </span>
                <span className="text-xs font-medium text-emerald-600 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-0.5 inline" /> {s.trend}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">{s.subtext}</p>
            </div>
          )
        })}
      </div>

      {/* Projects and Live Feed Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects (2 Columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Contracted Projects</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Current progress and upcoming delivery targets
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
              {activeProjects.length} Active Sprints
            </span>
          </div>

          <div className="space-y-4">
            {activeProjects.map((project) => (
              <Card
                key={project.id}
                className="hover:border-pinakin-300 hover:shadow-md transition-all duration-200 overflow-hidden"
                bodyClassName="p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <Badge variant={project.badgeVariant} dot pulse size="sm">
                        {project.status}
                      </Badge>
                      <span className="text-xs text-slate-400 font-medium">
                        &bull; {project.category}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {project.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="shrink-0 text-right sm:self-start">
                    <span className="text-xl font-extrabold text-slate-900">
                      {project.progress}%
                    </span>
                    <p className="text-[11px] text-slate-400 font-medium">Completed</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-pinakin-500 to-amber-500 h-2.5 rounded-full transition-all duration-700 shadow-xs"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                {/* Tech Stack Pills & Lead */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md border border-slate-200/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span>{project.deadline}</span>
                    </div>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center font-bold text-pinakin-600 hover:text-pinakin-800 transition-colors"
                    >
                      Milestones <ChevronRight className="h-4 w-4 ml-0.5" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Live Activity & Quick Support (1 Column) */}
        <div className="space-y-6">
          {/* Recent Activity Timeline */}
          <Card
            title="Recent Activity"
            subtitle="Real-time engineering & ticket events"
            bodyClassName="p-5"
          >
            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {activities.map((act) => (
                <div key={act.id} className="relative group">
                  {/* Timeline bullet */}
                  <div className="absolute -left-6 top-1 h-2.5 w-2.5 rounded-full bg-pinakin-500 ring-4 ring-white" />
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 leading-tight">
                        {act.title}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {act.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {act.detail}
                    </p>
                    <span className="text-[11px] font-medium text-pinakin-700 block">
                      &bull; {act.author}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 text-center">
              <Link
                to="/tickets"
                className="text-xs font-bold text-pinakin-600 hover:text-pinakin-700 inline-flex items-center gap-1"
              >
                View all support requests <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Card>

          {/* SLA & Account Manager Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-pinakin-500/5 to-transparent border border-pinakin-200/80">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-pinakin-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                RS
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">
                  Rajiv Sharma
                </h4>
                <p className="text-xs text-pinakin-700 font-medium">
                  Principal Account Architect
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Need to adjust sprint scope or discuss technical roadmap priorities? Schedule a direct sync with your technical director.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={handleRequestSprintReview}
            >
              Book Roadmap Session
            </Button>
          </div>
        </div>
      </div>

      {/* Project Milestones Modal */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.name}
          subtitle={`Led by ${selectedProject.lead} (${selectedProject.leadRole}) &bull; Target: ${selectedProject.deadline}`}
        >
          <div className="space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedProject.description}
            </p>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span>Sprint Progress</span>
                <span className="text-pinakin-600 font-bold">
                  {selectedProject.progress}% Completed
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-pinakin-500 h-2.5 rounded-full"
                  style={{ width: `${selectedProject.progress}%` }}
                />
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                Milestone Deliverables
              </h4>
              <div className="space-y-2">
                {selectedProject.milestones.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${
                      m.done
                        ? 'bg-emerald-50/50 border-emerald-200/80 text-emerald-900'
                        : 'bg-slate-50 border-slate-200/70 text-slate-700'
                    }`}
                  >
                    <span className="font-medium">{m.title}</span>
                    {m.done ? (
                      <span className="inline-flex items-center font-bold text-emerald-700 text-[11px] gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        In Progress
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
