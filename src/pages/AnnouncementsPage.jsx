import React, { useState } from 'react';
import { Card, Table, Button, Badge, Input, Select } from '../components/ui';
import { ViewModal, AlertModal, FormModal } from '../components/modals';
import { announcements } from '../data';

const AnnouncementsPage = () => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    audience: '',
    targetArea: '',
    priority: 'Low',
    startDate: '',
    endDate: ''
  });

  const columns = [
    {
      header: 'Title',
      accessor: 'title',
      render: (row) => (
        <div className="flex items-center space-x-2">
          <span className="font-medium text-gray-900">{row.title}</span>
        </div>
      ),
    },
    {
      header: 'Audience',
      accessor: 'audience',
      render: (row) => (
        <Badge variant="default" size="xs">{row.audience}</Badge>
      ),
    },
    {
      header: 'Target Area',
      accessor: 'targetArea',
      cellClassName: 'text-gray-600',
    },
    {
      header: 'Priority',
      accessor: 'priority',
      render: (row) => (
        <Badge 
          variant={
            row.priority === 'Urgent' ? 'urgent' :
            row.priority === 'Moderate' ? 'moderate' : 'default'
          }
          size="xs"
        >
          {row.priority}
        </Badge>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge 
          variant={row.status === 'Active' ? 'success' : 'default'}
          size="xs"
        >
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Date Posted',
      accessor: 'datePosted',
    },
    {
      header: 'Posted By',
      accessor: 'postedBy',
    },
  ];

  const handleView = (announcement) => {
    setSelectedAnnouncement(announcement);
    setShowViewModal(true);
  };

  const handleCreate = () => {
    setFormData({
      title: '',
      message: '',
      audience: '',
      targetArea: '',
      priority: 'Low',
      startDate: '',
      endDate: ''
    });
    setShowCreateModal(true);
  };

  const handleEdit = (announcement) => {
    setSelectedAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      message: announcement.message,
      audience: announcement.audience,
      targetArea: announcement.targetArea,
      priority: announcement.priority,
      startDate: announcement.startDate,
      endDate: announcement.endDate
    });
    setShowEditModal(true);
  };

  const handleDelete = (announcement) => {
    setSelectedAnnouncement(announcement);
    setShowDeleteModal(true);
  };

  const handleSubmitCreate = (e) => {
    e.preventDefault();
    console.log('Creating announcement:', formData);
    setShowCreateModal(false);
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    console.log('Updating announcement:', selectedAnnouncement.id, formData);
    setShowEditModal(false);
  };

  const confirmDelete = () => {
    console.log('Deleting announcement:', selectedAnnouncement);
    setShowDeleteModal(false);
  };

  const audienceOptions = [
    { value: 'All Users', label: 'All Users' },
    { value: 'Purok Leader', label: 'Purok Leaders' },
    { value: 'Business Owners', label: 'Business Owners' },
  ];

  const priorityOptions = [
    { value: 'Low', label: 'Low' },
    { value: 'Moderate', label: 'Moderate' },
    { value: 'Urgent', label: 'Urgent' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600 mt-1">Create and manage system announcements</p>
        </div>
        <Button variant="primary" onClick={handleCreate}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Announcement
        </Button>
      </div>

    

      {/* Announcements Table */}
      <Table
        data={announcements}
        columns={columns}
        searchable={true}
        searchPlaceholder="Search announcements..."
        paginated={true}
        pageSize={10}
        pageSizeOptions={[10, 20, 50]}
        actions={(row) => (
          <>
            <Button size="xs" variant="ghost" onClick={() => handleView(row)}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </Button>
            <Button size="xs" variant="ghost" onClick={() => handleEdit(row)}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </Button>
            <Button size="xs" variant="danger" onClick={() => handleDelete(row)}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </Button>
          </>
        )}
      />

      {/* View Modal */}
      <ViewModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        title="Announcement Details"
        size="lg"
      >
        {selectedAnnouncement && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Title</h3>
              <p className="text-lg font-semibold text-gray-900">{selectedAnnouncement.title}</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Audience</h3>
                <Badge variant="default">{selectedAnnouncement.audience}</Badge>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Priority</h3>
                <Badge variant={
                  selectedAnnouncement.priority === 'Urgent' ? 'urgent' :
                  selectedAnnouncement.priority === 'Moderate' ? 'moderate' : 'default'
                }>
                  {selectedAnnouncement.priority}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Target Area</h3>
                <p className="text-base text-gray-900">{selectedAnnouncement.targetArea}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
                <Badge variant={selectedAnnouncement.status === 'Active' ? 'success' : 'default'}>
                  {selectedAnnouncement.status}
                </Badge>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Message</h3>
              <p className="text-base text-gray-900 bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">
                {selectedAnnouncement.message}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Start Date</h3>
                <p className="text-base text-gray-900">{selectedAnnouncement.startDate}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">End Date</h3>
                <p className="text-base text-gray-900">{selectedAnnouncement.endDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Posted By</h3>
                <p className="text-base text-gray-900">{selectedAnnouncement.postedBy}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Date Posted</h3>
                <p className="text-base text-gray-900">{selectedAnnouncement.datePosted}</p>
              </div>
            </div>

            {selectedAnnouncement.attachments && selectedAnnouncement.attachments.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Attachments</h3>
                <div className="space-y-2">
                  {selectedAnnouncement.attachments.map((file, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                      </svg>
                      <span className="text-sm text-gray-900">{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </ViewModal>

      {/* Create Modal */}
      <FormModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleSubmitCreate}
        title="Create New Announcement"
        submitText="Create Announcement"
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter announcement title"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Enter your announcement message..."
              rows={5}
              required
              className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Audience"
              value={formData.audience}
              onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
              options={audienceOptions}
              placeholder="Select audience"
              required
            />

            <Select
              label="Priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              options={priorityOptions}
              required
            />
          </div>

          <Input
            label="Target Area"
            type="text"
            value={formData.targetArea}
            onChange={(e) => setFormData({ ...formData, targetArea: e.target.value })}
            placeholder="e.g., All areas, Poblacion, etc."
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
            />

            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              required
            />
          </div>
        </div>
      </FormModal>

      {/* Edit Modal */}
      <FormModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleSubmitEdit}
        title="Edit Announcement"
        submitText="Update Announcement"
        size="lg"
      >
        <div className="space-y-4">
          <Input
            label="Title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              required
              className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Audience"
              value={formData.audience}
              onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
              options={audienceOptions}
              required
            />

            <Select
              label="Priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              options={priorityOptions}
              required
            />
          </div>

          <Input
            label="Target Area"
            type="text"
            value={formData.targetArea}
            onChange={(e) => setFormData({ ...formData, targetArea: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              required
            />

            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              required
            />
          </div>
        </div>
      </FormModal>

      {/* Delete Confirmation */}
      <AlertModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Delete Announcement"
        message={`Are you sure you want to delete "${selectedAnnouncement?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
};

export default AnnouncementsPage;
