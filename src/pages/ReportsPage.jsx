import React, { useState } from 'react';
import { Card, Table, Button, Badge } from '../components/ui';
import { ViewModal, AlertModal } from '../components/modals';
import { reports } from '../data';

const ReportsPage = () => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState(null);

  const columns = [
    {
      header: 'Report ID',
      accessor: 'id',
      width: '100px',
    },
    {
      header: 'Reporter',
      accessor: 'reporterName',
    },
    {
      header: 'Role',
      accessor: 'reporterRole',
      render: (row) => (
        <Badge variant={row.reporterRole === 'Purok Leader' ? 'primary' : 'info'} size="xs">
          {row.reporterRole}
        </Badge>
      ),
    },
    {
      header: 'Type',
      accessor: 'reportType',
    },
    {
      header: 'Location',
      render: (row) => `${row.barangay}, ${row.purok}`,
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
          variant={
            row.status === 'Resolved' ? 'resolved' :
            row.status === 'In Progress' ? 'info' :
            row.status === 'Pending' ? 'pending' : 'rejected'
          }
          size="xs"
        >
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Date',
      accessor: 'dateSubmitted',
    },
  ];

  const handleView = (report) => {
    setSelectedReport(report);
    setShowViewModal(true);
  };

  const handleStatusChange = (report, status) => {
    setSelectedReport(report);
    setNewStatus(status);
    setShowStatusModal(true);
  };

  const confirmStatusChange = () => {
    console.log(`Changing status to ${newStatus} for report:`, selectedReport);
    setShowStatusModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports Management</h1>
          <p className="text-gray-600 mt-1">View and manage waste collection reports</p>
        </div>
      </div>

      
      {/* Reports Table */}
      <Table
        data={reports}
        columns={columns}
        searchable={true}
        searchPlaceholder="Search by reporter, type, location..."
        paginated={true}
        pageSize={10}
        pageSizeOptions={[10, 20, 50, 100]}
        actions={(row) => (
          <>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => handleView(row)}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </Button>
            {row.status === 'Pending' && (
              <Button
                size="xs"
                variant="info"
                onClick={() => handleStatusChange(row, 'In Progress')}
              >
                Start
              </Button>
            )}
            {row.status === 'In Progress' && (
              <Button
                size="xs"
                variant="success"
                onClick={() => handleStatusChange(row, 'Resolved')}
              >
                Resolve
              </Button>
            )}
            {row.status !== 'Rejected' && row.status !== 'Resolved' && (
              <Button
                size="xs"
                variant="danger"
                onClick={() => handleStatusChange(row, 'Rejected')}
              >
                Reject
              </Button>
            )}
          </>
        )}
      />

      {/* View Modal */}
      <ViewModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        title="Report Details"
        size="lg"
      >
        {selectedReport && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Report ID</h3>
                <p className="text-base text-gray-900">{selectedReport.id}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
                <Badge variant={
                  selectedReport.status === 'Resolved' ? 'resolved' :
                  selectedReport.status === 'In Progress' ? 'info' :
                  selectedReport.status === 'Pending' ? 'pending' : 'rejected'
                }>
                  {selectedReport.status}
                </Badge>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reporter Information</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Name</h3>
                  <p className="text-base text-gray-900">{selectedReport.reporterName}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Role</h3>
                  <p className="text-base text-gray-900">{selectedReport.reporterRole}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Barangay</h3>
                  <p className="text-base text-gray-900">{selectedReport.barangay}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Purok</h3>
                  <p className="text-base text-gray-900">{selectedReport.purok}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Report Details</h3>
              <div className="grid grid-cols-2 gap-6 mb-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Report Type</h3>
                  <p className="text-base text-gray-900">{selectedReport.reportType}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Priority Level</h3>
                  <Badge variant={
                    selectedReport.priority === 'Urgent' ? 'urgent' :
                    selectedReport.priority === 'Moderate' ? 'moderate' : 'default'
                  }>
                    {selectedReport.priority}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Date Submitted</h3>
                  <p className="text-base text-gray-900">{selectedReport.dateSubmitted}</p>
                </div>
                {selectedReport.resolvedDate && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Resolved Date</h3>
                    <p className="text-base text-gray-900">{selectedReport.resolvedDate}</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Complaint</h3>
                <p className="text-base text-gray-900 bg-gray-50 p-4 rounded-lg">{selectedReport.complaint}</p>
              </div>

              {selectedReport.photo && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Evidence Photo</h3>
                  <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm text-gray-600">{selectedReport.photo}</p>
                  </div>
                </div>
              )}

              {selectedReport.staffRemarks && (
                <div className="mt-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Staff Remarks</h3>
                  <p className="text-base text-gray-900 bg-blue-50 p-4 rounded-lg">{selectedReport.staffRemarks}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </ViewModal>

      {/* Status Change Confirmation Modal */}
      <AlertModal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onConfirm={confirmStatusChange}
        title={`Change Status to ${newStatus}`}
        message={`Are you sure you want to change the status of report ${selectedReport?.id} to "${newStatus}"?`}
        confirmText="Confirm"
        variant={newStatus === 'Resolved' ? 'success' : newStatus === 'Rejected' ? 'danger' : 'info'}
      />
    </div>
  );
};

export default ReportsPage;
