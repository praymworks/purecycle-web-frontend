import React, { useState } from 'react';
import { Card, Badge } from '../components/ui';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const Dashboard = ({ user, onNavigate }) => {
  const [timeFilter, setTimeFilter] = useState('This Month');

  const handleQuickAction = (action) => {
    console.log('Quick action:', action);
    if (onNavigate) {
      onNavigate(action);
    }
  };
  // Mock data
  const stats = user?.role === 'admin' ? [
    { label: 'Total Users', value: '19', subtext: 'Businessmen: 9 | Purok Leaders: 10', color: 'primary' },
    { label: 'Total Reports', value: '23', subtext: 'Done: 15 | Pending: 8', color: 'blue' },
    { label: 'Announcements', value: '6', subtext: 'Active: 4 | Expired: 2', color: 'green' },
    { label: 'Pending Approvals', value: '3', subtext: 'Requires attention', color: 'yellow' },
  ] : [
    { label: 'Total Reports', value: '23', subtext: 'All submissions', color: 'primary' },
    { label: 'Pending', value: '12', subtext: 'Awaiting review', color: 'yellow' },
    { label: 'In Progress', value: '6', subtext: 'Being processed', color: 'blue' },
    { label: 'Resolved', value: '32', subtext: 'Completed', color: 'green' },
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'Juan Dela Cruz',
      role: 'Purok Leader',
      action: 'Registered as new Purok Leader',
      time: '2 hours ago',
      badge: 'pending'
    },
    {
      id: 2,
      user: 'Jonathan G. Buslon',
      role: 'Business Owner',
      action: 'Account approved',
      time: '5 hours ago',
      badge: 'approved'
    },
    {
      id: 3,
      user: 'Maria Santos',
      role: 'Purok Leader',
      action: 'Submitted missed pickup report',
      time: '1 day ago',
      badge: 'moderate'
    },
  ];

  // Waste Watch Report Ranking Data
  const wasteReportRanking = [
    { area: 'YL', reports: 15, color: '#f87171' },
    { area: 'Carenderia', reports: 13, color: '#fbbf24' },
    { area: 'Purok 1', reports: 12, color: '#fbbf24' },
    { area: 'Purok 3', reports: 10, color: '#fde047' },
    { area: 'Shoppers', reports: 8, color: '#fde047' },
    { area: 'Purok 2', reports: 6, color: '#93c5fd' },
    { area: 'Purok 5', reports: 5, color: '#86efac' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your waste management system today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} padding={false} hover className="overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-2">{stat.subtext}</p>
                </div>
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <svg className={`w-6 h-6 text-${stat.color}-600`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
            </div>
            <div className={`h-1 bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600`}></div>
          </Card>
        ))}
      </div>

      {/* Waste Watch Chart - Admin Only */}
      {user?.role === 'admin' && (
        <Card title="Waste Watch: Report Ranking" subtitle="Reports submitted by area">
          <div className="flex items-center justify-end space-x-2 mb-4">
            {['Today', 'This Week', 'This Month'].map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`
                  px-3 py-1.5 text-xs font-medium rounded-lg transition-colors
                  ${timeFilter === filter
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
              >
                {filter}
              </button>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={wasteReportRanking}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="area" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.5rem',
                }}
              />
              <Bar dataKey="reports" radius={[8, 8, 0, 0]}>
                {wasteReportRanking.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Recent Activity */}
      <Card title="Recent Activity" subtitle="Latest updates from your system">
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold flex-shrink-0">
                {activity.user.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                  <Badge variant="default" size="xs">{activity.role}</Badge>
                </div>
                <p className="text-sm text-gray-600 mt-1">{activity.action}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
              <Badge variant={activity.badge} size="xs">
                {activity.badge}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      {user?.role === 'admin' && (
        <Card title="Quick Actions" subtitle="Frequently used features">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => handleQuickAction('users')}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary-200 transition-colors">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900">Approve Users</h3>
              <p className="text-sm text-gray-600 mt-1">Review pending accounts</p>
              <div className="flex items-center text-xs text-primary-600 font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                Go to Users <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            <button 
              onClick={() => handleQuickAction('announcements')}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-green-200 transition-colors">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900">Create Announcement</h3>
              <p className="text-sm text-gray-600 mt-1">Post new update</p>
              <div className="flex items-center text-xs text-green-600 font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                Go to Announcements <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            <button 
              onClick={() => handleQuickAction('analytics')}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-200 transition-colors">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-medium text-gray-900">View Analytics</h3>
              <p className="text-sm text-gray-600 mt-1">System reports & stats</p>
              <div className="flex items-center text-xs text-blue-600 font-medium mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                Go to Analytics <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
