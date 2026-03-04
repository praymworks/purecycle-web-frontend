import React, { useState } from 'react';
import { Card, Button, Badge, Select, Input } from '../components/ui';
import { ViewModal, AlertModal, FormModal } from '../components/modals';
import { schedules as schedulesData, routes as routesData } from '../data';

const SchedulesPage = () => {
  const [schedules, setSchedules] = useState(schedulesData);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [showCreateFromRouteModal, setShowCreateFromRouteModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'
  const [cancellingSchedule, setCancellingSchedule] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewingSchedule, setViewingSchedule] = useState(null);
  const [showScheduleDetailsModal, setShowScheduleDetailsModal] = useState(false);
  const [showBulkCreateModal, setShowBulkCreateModal] = useState(false);
  const [bulkCreateData, setBulkCreateData] = useState({
    routeId: '',
    startDate: '',
    endDate: '',
    daysOfWeek: [],
    startTime: '06:00'
  });
  
  // Create from route state
  const [routeScheduleData, setRouteScheduleData] = useState({
    routeId: '',
    day: 'Monday',
    date: '',
    startTime: '06:00'
  });

  const currentSchedule = schedules.find(s => s.day === selectedDay);

  const dayOptions = [
    { value: 'Monday', label: 'Monday' },
    { value: 'Tuesday', label: 'Tuesday' },
    { value: 'Wednesday', label: 'Wednesday' },
    { value: 'Thursday', label: 'Thursday' },
    { value: 'Friday', label: 'Friday' },
  ];

  // Get schedule status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'primary';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  // Get location status label
  const getStatusLabel = (status) => {
    switch (status) {
      case 'start': return 'Start';
      case 'finish': return 'Finish';
      case 'ongoing': return 'Ongoing';
      default: return status;
    }
  };
  
  // Get location status circle color (for the route visualization)
  const getLocationStatusColor = (status) => {
    switch (status) {
      case 'start':
        return 'bg-purple-500 border-purple-600';
      case 'finish':
        return 'bg-red-500 border-red-600';
      case 'ongoing':
        return 'bg-yellow-400 border-yellow-500';
      default:
        return 'bg-gray-400 border-gray-500';
    }
  };

  const handleViewRoute = (location) => {
    setSelectedRoute(location);
    setShowRouteModal(true);
  };
  
  // Handle cancel schedule
  const handleOpenCancelModal = (schedule) => {
    setCancellingSchedule(schedule);
    setShowCancelModal(true);
  };
  
  const handleCancelSchedule = (e) => {
    e.preventDefault();
    
    setSchedules(prevSchedules => 
      prevSchedules.map(sched => 
        sched.id === cancellingSchedule.id 
          ? { ...sched, status: 'cancelled', cancelReason: cancelReason }
          : sched
      )
    );
    
    setShowCancelModal(false);
    setCancellingSchedule(null);
    setCancelReason('');
  };
  
  // Reactivate schedule
  const handleReactivateSchedule = (schedule) => {
    setSchedules(prevSchedules => 
      prevSchedules.map(sched => 
        sched.id === schedule.id 
          ? { ...sched, status: 'active', cancelReason: undefined }
          : sched
      )
    );
  };
  
  // Mark schedule as completed
  const handleMarkAsCompleted = (schedule) => {
    setSchedules(prevSchedules => 
      prevSchedules.map(sched => 
        sched.id === schedule.id 
          ? { ...sched, status: 'completed' }
          : sched
      )
    );
  };

  // Create schedule from route
  const handleCreateFromRoute = (e) => {
    e.preventDefault();
    
    const selectedRoute = routesData.find(r => r.id === routeScheduleData.routeId);
    if (!selectedRoute) return;
    
    // Convert waypoints to schedule locations with time intervals
    const startHour = parseInt(routeScheduleData.startTime.split(':')[0]);
    const startMinute = parseInt(routeScheduleData.startTime.split(':')[1]);
    
    const routeLocations = selectedRoute.waypoints.map((wp, idx) => {
      // Add 30 minutes for each stop
      const totalMinutes = startHour * 60 + startMinute + (idx * 30);
      const hour = Math.floor(totalMinutes / 60) % 24;
      const minute = totalMinutes % 60;
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const hour12 = hour % 12 || 12;
      const time = `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${ampm}`;
      
      return {
        location: wp.name,
        time: time,
        status: wp.type
      };
    });
    
    // Check if schedule exists for the day
    const existingSchedule = schedules.find(s => s.day === routeScheduleData.day);
    
    if (existingSchedule) {
      // Update existing schedule
      setSchedules(prevSchedules => {
        return prevSchedules.map(schedule => {
          if (schedule.day === routeScheduleData.day) {
            return {
              ...schedule,
              route: routeLocations
            };
          }
          return schedule;
        });
      });
    } else {
      // Create new schedule
      const newSchedule = {
        id: `SCH-${String(schedules.length + 1).padStart(3, '0')}`,
        day: routeScheduleData.day,
        date: routeScheduleData.date,
        status: 'active',
        route: routeLocations
      };
      setSchedules([...schedules, newSchedule]);
    }
    
    setShowCreateFromRouteModal(false);
    setSelectedDay(routeScheduleData.day);
    setRouteScheduleData({ routeId: '', day: 'Monday', date: '', startTime: '06:00' });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Collection Schedules</h1>
          <p className="text-gray-600 mt-1">View and manage waste collection schedules and routes</p>
        </div>
        <div className="flex items-center space-x-3">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                viewMode === 'list' 
                  ? 'bg-white text-gray-900 shadow' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              List
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                viewMode === 'calendar' 
                  ? 'bg-white text-gray-900 shadow' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Calendar
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button onClick={() => setShowCreateFromRouteModal(true)} variant="primary">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Schedule
            </Button>
            <Button onClick={() => setShowBulkCreateModal(true)} variant="outline">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Bulk Create
            </Button>
          </div>
          
          {viewMode === 'list' && (
            <Select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              options={dayOptions}
              className="w-48"
            />
          )}
         
        </div>
      </div>
      {/* Calendar or List View */}
      {viewMode === 'calendar' ? (
        <Card>
          <div className="p-6">
            {/* Calendar Header with Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const newMonth = new Date(currentMonth);
                    newMonth.setMonth(newMonth.getMonth() - 1);
                    setCurrentMonth(newMonth);
                  }}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setCurrentMonth(new Date())}
                  className="px-3 py-1.5 text-sm font-medium hover:bg-gray-100 rounded"
                >
                  Today
                </button>
                <button
                  onClick={() => {
                    const newMonth = new Date(currentMonth);
                    newMonth.setMonth(newMonth.getMonth() + 1);
                    setCurrentMonth(newMonth);
                  }}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {/* Day Headers */}
              <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-200">
                {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                  <div key={day} className="p-3 text-center text-sm font-semibold text-gray-700 border-r border-gray-200 last:border-r-0">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar Days Grid */}
              <div className="grid grid-cols-7">
                {(() => {
                  const year = currentMonth.getFullYear();
                  const month = currentMonth.getMonth();
                  const firstDay = new Date(year, month, 1).getDay();
                  const daysInMonth = new Date(year, month + 1, 0).getDate();
                  const days = [];
                  
                  // Empty cells for days before month starts
                  for (let i = 0; i < firstDay; i++) {
                    days.push(
                      <div key={`empty-${i}`} className="min-h-32 p-2 bg-gray-50 border-r border-b border-gray-200"></div>
                    );
                  }
                  
                  // Days of the month
                  for (let day = 1; day <= daysInMonth; day++) {
                    const currentDate = new Date(year, month, day);
                    const dateString = currentDate.toISOString().split('T')[0];
                    const daySchedules = schedules.filter(s => s.date === dateString);
                    const isToday = new Date().toDateString() === currentDate.toDateString();
                    
                    days.push(
                      <div
                        key={day}
                        className={`min-h-32 p-2 border-r border-b border-gray-200 ${
                          isToday ? 'bg-blue-50' : 'bg-white'
                        } hover:bg-gray-50`}
                      >
                        <div className={`text-sm font-medium mb-2 ${isToday ? 'text-blue-600' : 'text-gray-900'}`}>
                          {day}
                        </div>
                        <div className="space-y-1">
                          {daySchedules.map(schedule => (
                            <div
                              key={schedule.id}
                              onClick={() => {
                                setViewingSchedule(schedule);
                                setShowScheduleDetailsModal(true);
                              }}
                              className={`text-xs p-1.5 rounded cursor-pointer truncate ${
                                schedule.status === 'active' ? 'bg-blue-100 text-blue-800 hover:bg-blue-200' :
                                schedule.status === 'completed' ? 'bg-green-100 text-green-800 hover:bg-green-200' :
                                'bg-red-100 text-red-800 hover:bg-red-200'
                              }`}
                            >
                              <div className="font-medium">{schedule.day}</div>
                              <div className="text-[10px]">{schedule.route.length} stops</div>
                              {schedule.status === 'cancelled' && (
                                <div className="text-[10px]">Cancelled</div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  
                  return days;
                })()}
              </div>
            </div>
            
            {/* Legend */}
            <div className="mt-6 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-100 rounded"></div>
                <span>Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-100 rounded"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-100 rounded"></div>
                <span>Cancelled</span>
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <>
      {/* Weekly Overview */}
      <Card>
        <div className="p-4">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Weekly Overview</h3>
            <p className="text-xs text-gray-600">Collection schedule for the entire week</p>
          </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {schedules.map((schedule) => (
            <div
              key={schedule.id}
              className={`
                px-3 py-2 border-2 rounded-lg transition-all cursor-pointer
                ${selectedDay === schedule.day
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300 bg-white'
                }
              `}
              onClick={() => setSelectedDay(schedule.day)}
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className={`text-base font-bold ${selectedDay === schedule.day ? 'text-primary-700' : 'text-gray-900'}`}>
                  {schedule.day}
                </h3>
                <Badge variant={getStatusColor(schedule.status)} size="xs">
                  {schedule.status}
                </Badge>
              </div>
              
              {schedule.date && (
                <div className="text-sm text-gray-600 mb-0.5">
                  {new Date(schedule.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              )}
              
              <div className="text-sm text-gray-600 mb-0.5">
                📍 {schedule.route.length} stops
              </div>
              
              {schedule.status === 'cancelled' && schedule.cancelReason && (
                <div className="mb-0.5 p-1 bg-red-50 border border-red-200 rounded text-xs text-red-700 truncate">
                  ⚠️ {schedule.cancelReason}
                </div>
              )}
              
              <div className="text-sm text-gray-600 truncate">
                {schedule.route[0]?.location} → {schedule.route[schedule.route.length - 1]?.location}
              </div>
            </div>
          ))}
        </div>
        </div>
      </Card>

      {/* Current Day Info */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{selectedDay} Route</h2>
            <p className="text-sm text-gray-600 mt-1">Collection route for {selectedDay}</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-purple-100 rounded-lg">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm font-medium text-purple-900">Start</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-100 rounded-lg">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span className="text-sm font-medium text-yellow-900">Ongoing</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-red-100 rounded-lg">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm font-medium text-red-900">Finish</span>
            </div>
          </div>
        </div>

        {/* Route Visualization */}
        {currentSchedule && (
          <div className="relative">
            {/* Connection Lines */}
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gray-200"></div>

            {/* Route Locations */}
            <div className="space-y-4">
              {currentSchedule.route.map((location, index) => (
                <div
                  key={index}
                  className="relative flex items-center space-x-4 group"
                >
                  {/* Status Indicator */}
                  <div className={`
                    relative z-10 w-12 h-12 rounded-full border-4 flex items-center justify-center
                    ${getLocationStatusColor(location.status)}
                    shadow-md transition-transform group-hover:scale-110
                  `}>
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>

                  {/* Location Card */}
                  <div className="flex-1 bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-primary-500 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-base font-semibold text-gray-900">{location.location}</h3>
                          <Badge variant={
                            location.status === 'start' ? 'primary' :
                            location.status === 'finish' ? 'danger' : 'warning'
                          } size="xs">
                            {getStatusLabel(location.status)}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{location.time}</span>
                          </div>
                          {index > 0 && (
                            <div className="flex items-center space-x-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                              </svg>
                              <span>Stop {index}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => handleViewRoute(location)}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!currentSchedule && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-600">No schedule available for {selectedDay}</p>
          </div>
        )}
      </Card>
        </>
      )}



      {/* Location Details Modal */}
      <ViewModal
        isOpen={showRouteModal}
        onClose={() => setShowRouteModal(false)}
        title="Location Details"
        size="md"
      >
        {selectedRoute && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Location Name</h3>
              <p className="text-lg font-semibold text-gray-900">{selectedRoute.location}</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Scheduled Time</h3>
                <p className="text-base text-gray-900">{selectedRoute.time}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
                <Badge variant={
                  selectedRoute.status === 'start' ? 'primary' :
                  selectedRoute.status === 'finish' ? 'danger' : 'warning'
                }>
                  {getStatusLabel(selectedRoute.status)}
                </Badge>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Day</h3>
              <p className="text-base text-gray-900">{selectedDay}</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-blue-900">Collection Information</p>
                  <p className="text-xs text-blue-700 mt-1">
                    Collection crew should arrive at this location at the scheduled time. 
                    Please ensure proper waste segregation before collection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </ViewModal>

      {/* Create Schedule from Route Modal */}
      <FormModal
        isOpen={showCreateFromRouteModal}
        onClose={() => setShowCreateFromRouteModal(false)}
        onSubmit={handleCreateFromRoute}
        title="Create Schedule from Route"
        submitText="Create Schedule"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
            <p className="text-sm text-blue-800">
              <strong>Quick Create:</strong> Select a route and day to automatically generate a schedule with 30-minute intervals between stops.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Route *
            </label>
            <select
              value={routeScheduleData.routeId}
              onChange={(e) => setRouteScheduleData({ ...routeScheduleData, routeId: e.target.value })}
              className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Choose a route...</option>
              {routesData.map((route) => (
                <option key={route.id} value={route.id}>
                  {route.name} ({route.waypoints.length} waypoints - {route.distance})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Schedule Date *
            </label>
            <Input
              type="date"
              value={routeScheduleData.date}
              onChange={(e) => {
                const selectedDate = new Date(e.target.value);
                const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
                setRouteScheduleData({ 
                  ...routeScheduleData, 
                  date: e.target.value,
                  day: dayOfWeek
                });
              }}
              required
            />
            {routeScheduleData.date && (
              <p className="text-xs text-gray-600 mt-1">
                <strong>Day:</strong> {routeScheduleData.day}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Time *
            </label>
            <Input
              type="time"
              value={routeScheduleData.startTime}
              onChange={(e) => setRouteScheduleData({ ...routeScheduleData, startTime: e.target.value })}
              required
            />
            <p className="text-xs text-gray-500 mt-1">Collection will start at this time</p>
          </div>

          {routeScheduleData.routeId && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
              <p className="text-sm text-gray-600">
                {routesData.find(r => r.id === routeScheduleData.routeId)?.waypoints.length} stops will be scheduled on <strong>{routeScheduleData.day}</strong> starting at <strong>{routeScheduleData.startTime}</strong>
              </p>
            </div>
          )}
        </div>
      </FormModal>

      {/* Cancel Schedule Modal */}
      {cancellingSchedule && (
        <FormModal
          isOpen={showCancelModal}
          onClose={() => {
            setShowCancelModal(false);
            setCancellingSchedule(null);
            setCancelReason('');
          }}
          onSubmit={handleCancelSchedule}
          title="Cancel Schedule"
          submitText="Cancel Schedule"
          variant="danger"
        >
          <div className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-800">
                <strong>Warning:</strong> You are about to cancel the collection schedule for <strong>{cancellingSchedule.day}, {cancellingSchedule.date}</strong>.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Cancellation *
              </label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="e.g., Heavy rain and flooding, Vehicle breakdown, Holiday"
                required
                rows="3"
                className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                This reason will be shown to users and can be used in announcements
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                💡 <strong>Tip:</strong> After cancelling, create an announcement to notify residents about the cancellation and new schedule.
              </p>
            </div>
          </div>
        </FormModal>
      )}

      {/* Schedule Details Modal */}
      {viewingSchedule && (
        <ViewModal
          isOpen={showScheduleDetailsModal}
          onClose={() => {
            setShowScheduleDetailsModal(false);
            setViewingSchedule(null);
          }}
          title="Schedule Details"
          size="lg"
        >
          <div className="space-y-6">
            {/* Schedule Header */}
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{viewingSchedule.day}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {viewingSchedule.date ? new Date(viewingSchedule.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  }) : 'No date set'}
                </p>
              </div>
              <Badge variant={getStatusColor(viewingSchedule.status)} size="lg">
                {viewingSchedule.status}
              </Badge>
            </div>

            {/* Cancel Reason if cancelled */}
            {viewingSchedule.status === 'cancelled' && viewingSchedule.cancelReason && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 className="text-sm font-semibold text-red-900 mb-1">Cancellation Reason</h4>
                <p className="text-sm text-red-700">{viewingSchedule.cancelReason}</p>
              </div>
            )}

            {/* Schedule Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Total Stops</h4>
                <p className="text-lg font-semibold text-gray-900">{viewingSchedule.route.length}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Start Time</h4>
                <p className="text-lg font-semibold text-gray-900">{viewingSchedule.route[0]?.time || 'N/A'}</p>
              </div>
            </div>

            {/* Route Details */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Collection Route</h4>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {viewingSchedule.route.map((location, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold
                      ${location.status === 'start' ? 'bg-purple-500' :
                        location.status === 'finish' ? 'bg-red-500' : 'bg-yellow-400'}
                    `}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-900">{location.location}</p>
                        <Badge
                          variant={
                            location.status === 'start' ? 'primary' :
                            location.status === 'finish' ? 'danger' : 'warning'
                          }
                          size="xs"
                        >
                          {getStatusLabel(location.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{location.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-4 border-t">
              {viewingSchedule.status === 'active' && (
                <>
                  <Button
                    onClick={() => {
                      handleMarkAsCompleted(viewingSchedule);
                      setShowScheduleDetailsModal(false);
                    }}
                    variant="success"
                  >
                    ✓ Mark as Completed
                  </Button>
                  <Button
                    onClick={() => {
                      setShowScheduleDetailsModal(false);
                      handleOpenCancelModal(viewingSchedule);
                    }}
                    variant="danger"
                  >
                    Cancel Schedule
                  </Button>
                </>
              )}
              {viewingSchedule.status === 'cancelled' && (
                <Button
                  onClick={() => {
                    handleReactivateSchedule(viewingSchedule);
                    setShowScheduleDetailsModal(false);
                  }}
                  variant="success"
                >
                  Reactivate Schedule
                </Button>
              )}
              {viewingSchedule.status === 'completed' && (
                <Button
                  onClick={() => {
                    handleReactivateSchedule(viewingSchedule);
                    setShowScheduleDetailsModal(false);
                  }}
                  variant="primary"
                >
                  Reactivate Schedule
                </Button>
              )}
              <Button
                onClick={() => setShowScheduleDetailsModal(false)}
                variant="outline"
              >
                Close
              </Button>
            </div>
          </div>
        </ViewModal>
      )}
    </div>
  );
};

export default SchedulesPage;
