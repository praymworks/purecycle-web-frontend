import React, { useState } from 'react';
import { Card, Table, Button, Badge } from '../components/ui';
import { AlertModal, ViewModal, FormModal } from '../components/modals';
import { users } from '../data';
import { Input, Select } from '../components/ui';

const UsersPage = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [userToEdit, setUserToEdit] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [passwordCopied, setPasswordCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNo: '',
    role: '',
    password: '',
  });
  const [editFormData, setEditFormData] = useState({
    name: '',
    email: '',
    contactNo: '',
    role: '',
  });

  const columns = [
    {
      header: 'User ID',
      accessor: 'id',
      width: '100px',
    },
    {
      header: 'Name',
      accessor: 'name',
    },
    {
      header: 'Role',
      accessor: 'role',
      render: (row) => (
        <Badge variant={row.role === 'Purok Leader' ? 'primary' : 'info'} size="xs">
          {row.role}
        </Badge>
      ),
    },
    {
      header: 'Barangay',
      accessor: 'barangay',
    },
    {
      header: 'Purok',
      accessor: 'purok',
    },
    {
      header: 'Contact',
      accessor: 'contactNo',
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => (
        <Badge 
          variant={
            row.status === 'Approved' ? 'approved' :
            row.status === 'Pending' ? 'pending' :
            row.status === 'Rejected' ? 'rejected' : 'default'
          }
          size="xs"
        >
          {row.status}
        </Badge>
      ),
    },
    {
      header: 'Date',
      accessor: 'dateCreated',
    },
  ];

  const handleView = (user) => {
    // Only show view for Purok Leader and Business Owner
    if (user.role === 'Purok Leader' || user.role === 'Business Owner') {
      setSelectedUser(user);
      setShowViewModal(true);
    }
  };

  const handleEdit = (user) => {
    setUserToEdit(user);
    setEditFormData({
      name: user.name,
      email: user.email,
      contactNo: user.contactNo,
      role: user.role,
    });
    setShowEditModal(true);
  };

  const handleSubmitEdit = () => {
    console.log('Updating user:', userToEdit.id, editFormData);
    setShowEditModal(false);
  };

  const handleResetPassword = (user) => {
    setUserToEdit(user);
    const generatedPassword = generatePassword();
    setNewPassword(generatedPassword);
    setPasswordCopied(false);
    setShowResetPasswordModal(true);
  };

  const handleCopyPassword = () => {
    navigator.clipboard.writeText(newPassword);
    setPasswordCopied(true);
    setTimeout(() => setPasswordCopied(false), 2000);
  };

  const handleSubmitResetPassword = () => {
    console.log('Resetting password for:', userToEdit, 'New password:', newPassword);
    setShowResetPasswordModal(false);
  };

  const handleDelete = (user) => {
    setUserToDelete(user);
    setShowDeleteModal(true);
  };

  const handleApprove = (user) => {
    setSelectedUser(user);
    setShowApproveModal(true);
  };

  const handleReject = (user) => {
    setSelectedUser(user);
    setShowRejectModal(true);
  };

  const confirmDelete = () => {
    console.log('Deleting user:', userToDelete);
    setShowDeleteModal(false);
    setUserToDelete(null);
  };

  const confirmApprove = () => {
    console.log('Approving user:', selectedUser);
    setShowApproveModal(false);
  };

  const confirmReject = () => {
    console.log('Rejecting user:', selectedUser);
    setShowRejectModal(false);
  };

  const handleCreate = () => {
    const tempPassword = generatePassword();
    setFormData({
      name: '',
      email: '',
      contactNo: '',
      role: '',
      password: tempPassword,
    });
    setShowCreateModal(true);
  };

  const handleSubmitCreate = (e) => {
    e.preventDefault();
    console.log('Creating user:', formData);
    setShowCreateModal(false);
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleGeneratePassword = () => {
    setFormData({ ...formData, password: generatePassword() });
  };

  const roleOptions = [
    { value: 'admin', label: 'Admin' },
    { value: 'staff', label: 'Staff' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Accounts</h1>
          <p className="text-gray-600 mt-1">View and manage user accounts</p>
        </div>
        <Button variant="primary" onClick={handleCreate}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
          Add New User
        </Button>
      </div>



      {/* Users Table */}
      <Table
        data={users}
        columns={columns}
        searchable={true}
        searchPlaceholder="Search by name, email, ID..."
        paginated={true}
        pageSize={10}
        pageSizeOptions={[10, 20, 50, 100]}
        actions={(row) => (
          <>
            {/* View - Only for Purok Leader and Business Owner */}
            {(row.role === 'Purok Leader' || row.role === 'Business Owner') && (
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
            )}

            {/* Edit - Only for Admin and Staff */}
            {(row.role === 'Admin' || row.role === 'Staff') && (
              <Button
                size="xs"
                variant="ghost"
                onClick={() => handleEdit(row)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </Button>
            )}

            {/* Approve/Reject - Only for Pending */}
            {row.status === 'Pending' && (
              <>
                <Button
                  size="xs"
                  variant="success"
                  onClick={() => handleApprove(row)}
                >
                  Approve
                </Button>
                <Button
                  size="xs"
                  variant="danger"
                  onClick={() => handleReject(row)}
                >
                  Reject
                </Button>
              </>
            )}

            {/* Delete */}
            <Button
              size="xs"
              variant="danger"
              onClick={() => handleDelete(row)}
            >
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
        title="User Details"
        size="lg"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">User ID</h3>
                <p className="text-base text-gray-900">{selectedUser.id}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
                <Badge variant={
                  selectedUser.status === 'Approved' ? 'approved' :
                  selectedUser.status === 'Pending' ? 'pending' : 'rejected'
                }>
                  {selectedUser.status}
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Full Name</h3>
                <p className="text-base text-gray-900">{selectedUser.name}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Role</h3>
                <p className="text-base text-gray-900">{selectedUser.role}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Email</h3>
                <p className="text-base text-gray-900">{selectedUser.email}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Contact Number</h3>
                <p className="text-base text-gray-900">{selectedUser.contactNo}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Barangay</h3>
                <p className="text-base text-gray-900">{selectedUser.barangay}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Purok</h3>
                <p className="text-base text-gray-900">{selectedUser.purok}</p>
              </div>
            </div>

            {selectedUser.businessName && (
              <>
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Information</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-1">Business Name</h3>
                      <p className="text-base text-gray-900">{selectedUser.businessName}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-1">Business Type</h3>
                      <p className="text-base text-gray-900">{selectedUser.businessType}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Business Address</h3>
                    <p className="text-base text-gray-900">{selectedUser.businessAddress}</p>
                  </div>
                </div>
              </>
            )}

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents</h3>
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(selectedUser.documents).map(([key, value]) => (
                  <div key={key} className="border border-gray-200 rounded-lg p-4 hover:border-primary-500 transition-colors cursor-pointer">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2">
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <p className="text-xs font-medium text-gray-900">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                    <p className="text-xs text-gray-500 mt-1">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </ViewModal>

      {/* Delete Confirmation Modal */}
      <AlertModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Delete User"
        message={`Are you sure you want to delete ${userToDelete?.name}? This action cannot be undone.`}
        confirmText="Delete"
        variant="danger"
      />

      {/* Approve Confirmation Modal */}
      <AlertModal
        isOpen={showApproveModal}
        onClose={() => setShowApproveModal(false)}
        onConfirm={confirmApprove}
        title="Approve User"
        message={`Are you sure you want to approve ${selectedUser?.name}'s account?`}
        confirmText="Approve"
        variant="success"
      />

      {/* Reject Confirmation Modal */}
      <AlertModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={confirmReject}
        title="Reject User"
        message={`Are you sure you want to reject ${selectedUser?.name}'s account?`}
        confirmText="Reject"
        variant="danger"
      />

      {/* Create User Modal */}
      <FormModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleSubmitCreate}
        title="Add New Admin/Staff User"
        submitText="Create User"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter full name"
            required
          />

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="email@example.com"
            required
          />

          <Input
            label="Contact Number"
            type="text"
            value={formData.contactNo}
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, '');
              if (value.length <= 11) {
                setFormData({ ...formData, contactNo: value });
              }
            }}
            placeholder="09xxxxxxxxx"
            helperText="11 digits, numbers only"
            required
          />

          <Select
            label="Role"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            options={roleOptions}
            placeholder="Select role"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Temporary Password <span className="text-red-500">*</span>
            </label>
            <div className="flex space-x-2">
              <Input
                type="text"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Temporary password"
                required
                className="flex-1"
                fullWidth={false}
              />
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={handleGeneratePassword}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Generate
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              User will be required to change password on first login
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-yellow-900">Admin/Staff Account</p>
                <p className="text-xs text-yellow-700 mt-1">
                  This creates admin or staff accounts. Business Owners and Purok Leaders register through the public registration form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FormModal>

      {/* Edit Admin/Staff Modal */}
      <FormModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={(e) => { e.preventDefault(); handleSubmitEdit(); }}
        title="Edit User"
        submitText="Save Changes"
        size="md"
      >
        {userToEdit && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">User ID</h3>
                <p className="text-base text-gray-900 font-semibold">{userToEdit.id}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Role</h3>
                <Badge variant={editFormData.role === 'admin' ? 'primary' : 'info'}>
                  {editFormData.role}
                </Badge>
              </div>
            </div>

            <Select
              label="Role"
              value={editFormData.role}
              onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value })}
              options={roleOptions}
              required
            />

            <Input
              label="Full Name"
              type="text"
              value={editFormData.name}
              onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
              required
            />

            <Input
              label="Email Address"
              type="email"
              value={editFormData.email}
              onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
              required
            />

            <Input
              label="Contact Number"
              type="text"
              value={editFormData.contactNo}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                if (value.length <= 11) {
                  setEditFormData({ ...editFormData, contactNo: value });
                }
              }}
              helperText="11 digits, numbers only"
              required
            />

            <div className="border-t border-gray-200 pt-4">
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => {
                  setShowEditModal(false);
                  setTimeout(() => handleResetPassword(userToEdit), 300);
                }}
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                Reset Password
              </Button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Password cannot be edited, only reset
              </p>
            </div>
          </div>
        )}
      </FormModal>

      {/* Reset Password Modal */}
      <ViewModal
        isOpen={showResetPasswordModal}
        onClose={() => setShowResetPasswordModal(false)}
        title="Reset Password"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setShowResetPasswordModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmitResetPassword}>
              Confirm Reset
            </Button>
          </>
        }
      >
        {userToEdit && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">User</h3>
              <p className="text-base text-gray-900 font-semibold">{userToEdit.name}</p>
              <p className="text-sm text-gray-600">{userToEdit.email}</p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">New Temporary Password</h3>
              
              <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <code className="text-2xl font-mono font-bold text-gray-900 tracking-wider">
                    {newPassword}
                  </code>
                  <Button
                    variant={passwordCopied ? 'success' : 'primary'}
                    size="sm"
                    onClick={handleCopyPassword}
                  >
                    {passwordCopied ? (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="mt-4 flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setNewPassword(generatePassword())}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Generate New
                </Button>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-yellow-900">Important</p>
                    <p className="text-xs text-yellow-700 mt-1">
                      Make sure to copy and save this password. The user will need it to log in and will be required to change it on first login.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </ViewModal>
    </div>
  );
};

export default UsersPage;
