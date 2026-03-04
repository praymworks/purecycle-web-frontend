import React, { useState } from 'react';
import { Card, Badge, Button, Input } from '../components/ui';
import { notifications as notificationsData } from '../data';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState(notificationsData);
  const [filter, setFilter] = useState('all'); // all, unread, read
  const [typeFilter, setTypeFilter] = useState('all'); // all, report, account, announcement, schedule, system, analytics
  const [searchQuery, setSearchQuery] = useState('');

  // Filter notifications based on selected filters
  const filteredNotifications = notifications.filter(notif => {
    // Filter by read/unread status
    if (filter === 'unread' && !notif.unread) return false;
    if (filter === 'read' && notif.unread) return false;

    // Filter by type
    if (typeFilter !== 'all' && notif.type !== typeFilter) return false;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        notif.title.toLowerCase().includes(query) ||
        notif.message.toLowerCase().includes(query) ||
        notif.description.toLowerCase().includes(query)
      );
    }

    return true;
  });

  // Mark notification as read
  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, unread: false } : notif
      )
    );
  };

  // Mark notification as unread
  const markAsUnread = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, unread: true } : notif
      )
    );
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, unread: false }))
    );
  };

  // Delete notification
  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  // Get priority badge color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  // Get type badge color
  const getTypeColor = (type) => {
    switch (type) {
      case 'report': return 'danger';
      case 'account': return 'info';
      case 'announcement': return 'primary';
      case 'schedule': return 'warning';
      case 'system': return 'secondary';
      case 'analytics': return 'success';
      default: return 'secondary';
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-600 mt-1">
            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Mark all as read
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="p-4 space-y-4">
          {/* Search */}
          <div>
            <Input
              type="text"
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              }
            />
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-gray-700 self-center">Filter:</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                filter === 'unread'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Unread ({unreadCount})
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                filter === 'read'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Read ({notifications.length - unreadCount})
            </button>
          </div>

          {/* Type filters */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-gray-700 self-center">Type:</span>
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                typeFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setTypeFilter('report')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                typeFilter === 'report'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Reports
            </button>
            <button
              onClick={() => setTypeFilter('account')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                typeFilter === 'account'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Accounts
            </button>
            <button
              onClick={() => setTypeFilter('announcement')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                typeFilter === 'announcement'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Announcements
            </button>
            <button
              onClick={() => setTypeFilter('schedule')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                typeFilter === 'schedule'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Schedules
            </button>
            <button
              onClick={() => setTypeFilter('system')}
              className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                typeFilter === 'system'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              System
            </button>
          </div>
        </div>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card>
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No notifications found</h3>
              <p className="text-sm text-gray-600">
                {searchQuery ? 'Try adjusting your search or filters' : 'You have no notifications matching the selected filters'}
              </p>
            </div>
          </Card>
        ) : (
          filteredNotifications.map((notif) => (
            <Card key={notif.id} className={notif.unread ? 'border-l-4 border-l-blue-500' : ''}>
              <div className={`p-4 ${notif.unread ? 'bg-blue-50' : ''}`}>
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold ${
                      notif.unread ? 'bg-primary-600' : 'bg-gray-400'
                    }`}>
                      {notif.sender.avatar}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-base font-semibold text-gray-900">{notif.title}</h3>
                          {notif.unread && (
                            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <Badge variant={getTypeColor(notif.type)} size="sm" rounded>
                            {notif.type}
                          </Badge>
                          <Badge variant={getPriorityColor(notif.priority)} size="sm" rounded>
                            {notif.priority}
                          </Badge>
                          <span className="text-xs text-gray-500">{notif.time}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-2">{notif.message}</p>
                    <p className="text-sm text-gray-600 mb-3">{notif.description}</p>

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <span className="font-medium">{notif.sender.name}</span>
                      <span>•</span>
                      <span>{notif.sender.role}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      {notif.actionUrl && (
                        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                          View Details →
                        </button>
                      )}
                      {notif.unread ? (
                        <button
                          onClick={() => markAsRead(notif.id)}
                          className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                        >
                          Mark as read
                        </button>
                      ) : (
                        <button
                          onClick={() => markAsUnread(notif.id)}
                          className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                        >
                          Mark as unread
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notif.id)}
                        className="text-sm text-red-600 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Summary */}
      {filteredNotifications.length > 0 && (
        <div className="text-center text-sm text-gray-600">
          Showing {filteredNotifications.length} of {notifications.length} notifications
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
