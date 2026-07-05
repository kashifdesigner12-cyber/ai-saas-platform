'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  UsersIcon, 
  CpuChipIcon, 
  DocumentTextIcon, 
  ChartBarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EyeIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  BellIcon,
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

// Mock data
const stats = [
  { 
    label: 'Total Users', 
    value: '12,847', 
    change: '+12.5%', 
    trend: 'up',
    icon: UsersIcon,
    color: 'from-blue-500 to-cyan-500'
  },
  { 
    label: 'AI Requests', 
    value: '847', 
    change: '+8.2%', 
    trend: 'up',
    icon: CpuChipIcon,
    color: 'from-purple-500 to-pink-500'
  },
  { 
    label: 'Documents', 
    value: '3,429', 
    change: '+23.1%', 
    trend: 'up',
    icon: DocumentTextIcon,
    color: 'from-green-500 to-emerald-500'
  },
  { 
    label: 'Accuracy', 
    value: '98.7%', 
    change: '+0.5%', 
    trend: 'up',
    icon: ChartBarIcon,
    color: 'from-orange-500 to-red-500'
  },
];

const recentActivity = [
  { 
    action: 'AI Model Training Completed', 
    time: '2 minutes ago', 
    status: 'success',
    user: 'Sarah Johnson',
    icon: CheckCircleIcon
  },
  { 
    action: 'New User Registered', 
    time: '15 minutes ago', 
    status: 'info',
    user: 'Michael Chen',
    icon: UsersIcon
  },
  { 
    action: 'Document Processing Failed', 
    time: '1 hour ago', 
    status: 'error',
    user: 'Emily Rodriguez',
    icon: ExclamationTriangleIcon
  },
  { 
    action: 'API Key Generated', 
    time: '3 hours ago', 
    status: 'warning',
    user: 'David Kim',
    icon: Cog6ToothIcon
  },
  { 
    action: 'New Integration Added', 
    time: '5 hours ago', 
    status: 'success',
    user: 'Lisa Patel',
    icon: PlusIcon
  },
];

const tasks = [
  { title: 'Review AI Model Performance', priority: 'High', due: 'Today', completed: false },
  { title: 'Update Documentation', priority: 'Medium', due: 'Tomorrow', completed: false },
  { title: 'Team Meeting', priority: 'Low', due: 'In 2 days', completed: true },
  { title: 'Deploy New Features', priority: 'High', due: 'In 3 days', completed: false },
  { title: 'Security Audit', priority: 'Medium', due: 'In 5 days', completed: false },
];

export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900/95 backdrop-blur-xl border-r border-white/5 transform transition-all duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                AI
              </div>
              <span className="text-xl font-bold text-white">
                AI<span className="text-blue-400">SaaS</span>
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {[
              { label: 'Dashboard', icon: ChartBarIcon, href: '/dashboard', active: true },
              { label: 'AI Models', icon: CpuChipIcon, href: '#' },
              { label: 'Documents', icon: DocumentTextIcon, href: '#' },
              { label: 'Team', icon: UsersIcon, href: '#' },
              { label: 'Analytics', icon: ChartBarIcon, href: '#' },
              { label: 'Settings', icon: Cog6ToothIcon, href: '#' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300 group ${
                  item.active 
                    ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/20' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
                {item.active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-white/5">
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">John Doe</p>
                <p className="text-xs text-gray-400">john@example.com</p>
              </div>
              <ArrowRightOnRectangleIcon className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-xl border-b border-white/5 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-xl hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
              >
                <Bars3Icon className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 px-10 py-2 bg-slate-800/50 border border-white/5 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
                <BellIcon className="w-6 h-6 text-gray-400" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              </button>

              {/* User Avatar */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition-transform">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={stat.label}
                  className="group bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6 hover:border-blue-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">{stat.label}</p>
                      <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      stat.trend === 'up' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {stat.trend === 'up' ? <ArrowUpIcon className="w-3 h-3 mr-1" /> : <ArrowDownIcon className="w-3 h-3 mr-1" />}
                      {stat.change}
                    </span>
                    <span className="text-xs text-gray-500">vs last month</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
                <Link href="#" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  const statusColors = {
                    success: 'bg-green-500/20 text-green-400 border-green-500/20',
                    error: 'bg-red-500/20 text-red-400 border-red-500/20',
                    warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20',
                    info: 'bg-blue-500/20 text-blue-400 border-blue-500/20',
                  };
                  return (
                    <div key={index} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${statusColors[activity.status]} flex items-center justify-center border`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{activity.action}</p>
                          <p className="text-xs text-gray-400">by {activity.user}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tasks */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Tasks</h2>
                <button className="p-2 rounded-xl hover:bg-white/5 transition-colors text-gray-400 hover:text-white">
                  <PlusIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3">
                {tasks.map((task, index) => {
                  const priorityColors = {
                    High: 'bg-red-500/20 text-red-400 border-red-500/20',
                    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20',
                    Low: 'bg-green-500/20 text-green-400 border-green-500/20',
                  };
                  return (
                    <div 
                      key={index}
                      className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer ${
                        task.completed ? 'opacity-50' : ''
                      }`}
                      onClick={() => setSelectedTask(index)}
                    >
                      <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors ${
                        task.completed 
                          ? 'bg-green-500 border-green-500' 
                          : 'border-gray-500 hover:border-blue-500'
                      }`}>
                        {task.completed && <CheckCircleIcon className="w-3 h-3 text-white" />}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${priorityColors[task.priority]}`}>
                            {task.priority}
                          </span>
                          <span className="text-xs text-gray-500">{task.due}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/5 p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'New AI Model', icon: CpuChipIcon, color: 'from-blue-500 to-cyan-500' },
                { label: 'Upload Document', icon: DocumentTextIcon, color: 'from-green-500 to-emerald-500' },
                { label: 'Invite Team', icon: UsersIcon, color: 'from-purple-500 to-pink-500' },
                { label: 'View Analytics', icon: ChartBarIcon, color: 'from-orange-500 to-red-500' },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    className="group p-4 rounded-xl border border-white/5 hover:border-blue-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/5"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm font-medium text-white">{action.label}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}