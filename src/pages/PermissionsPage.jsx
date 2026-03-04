import React, { useState } from 'react';
import { Card, Table, Button, Badge } from '../components/ui';
import { ViewModal, AlertModal, FormModal } from '../components/modals';
import { permissions, roles } from '../data';
import { Input } from '../components/ui';

const PermissionsPage = () => {
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', slug: '', module: '', description: '' });
  const [selectedModule, setSelectedModule] = useState(null);
  const [showModuleModal, setShowModuleModal] = useState(false);

  const columns = [
    {
      header: 'Permission Name',
      accessor: 'name',
      render: (row) => (
        <span className="font-medium text-gray-900">{row.name}</span>
      ),
    },
    {
      header: 'Slug',
      accessor: 'slug',
      render: (row) => (
        <code className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">{row.slug}</code>
      ),
    },
    {
      header: 'Module',
      accessor: 'module',
      render: (row) => (
        <Badge variant="default" size="xs">{row.module}</Badge>
      ),
    },
    {
      header: 'Description',
      accessor: 'description',
      cellClassName: 'text-gray-600',
    },
    {
      header: 'Assigned Roles',
      render: (row) => {
        const assignedRoles = roles.filter(role => role.permissions.includes(row.slug));
        return (
          <span className="text-gray-900">{assignedRoles.length} role{assignedRoles.length !== 1 ? 's' : ''}</span>
        );
      },
    },
  ];

  const handleView = (permission) => {
    setSelectedPermission(permission);
    setShowViewModal(true);
  };

  const handleCreate = () => {
    setFormData({ name: '', slug: '', module: '', description: '' });
    setShowCreateModal(true);
  };

  const handleEdit = (permission) => {
    setSelectedPermission(permission);
    setFormData({
      name: permission.name,
      slug: permission.slug,
      module: permission.module,
      description: permission.description
    });
    setShowEditModal(true);
  };

  const handleDelete = (permission) => {
    setSelectedPermission(permission);
    setShowDeleteModal(true);
  };

  const handleSubmitCreate = (e) => {
    e.preventDefault();
    console.log('Creating permission:', formData);
    setShowCreateModal(false);
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    console.log('Updating permission:', selectedPermission.id, formData);
    setShowEditModal(false);
  };

  const confirmDelete = () => {
    console.log('Deleting permission:', selectedPermission);
    setShowDeleteModal(false);
  };

  // Group permissions by module
  const groupedPermissions = permissions.reduce((acc, perm) => {
    if (!acc[perm.module]) {
      acc[perm.module] = [];
    }
    acc[perm.module].push(perm);
    return acc;
  }, {});

  const modules = Object.keys(groupedPermissions);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Permissions Management</h1>
          <p className="text-gray-600 mt-1">Manage system permissions and access controls</p>
        </div>
        <Button variant="primary" onClick={handleCreate}>
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Permission
        </Button>
      </div>

      {/* Permissions by Module - Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Object.entries(groupedPermissions).map(([module, perms]) => {
          const handleViewModule = () => {
            setSelectedModule({ name: module, permissions: perms });
            setShowModuleModal(true);
          };
          
          return (
            <button
              key={module}
              onClick={handleViewModule}
              className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-primary-500 hover:shadow-lg transition-all duration-200 text-left group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                  <svg 
                    className="w-6 h-6 text-gray-600 group-hover:text-primary-600 transition-colors"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <svg 
                  className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {module}
              </h3>
              
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  {perms.length} permission{perms.length !== 1 ? 's' : ''}
                </p>
                <span className="text-xs text-primary-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  View all →
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Module Permissions Modal */}
      <ViewModal
        isOpen={showModuleModal}
        onClose={() => setShowModuleModal(false)}
        title={`${selectedModule?.name} Permissions`}
        size="xl"
      >
        {selectedModule && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              {selectedModule.permissions.length} permission{selectedModule.permissions.length !== 1 ? 's' : ''} in this module
            </p>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {selectedModule.permissions.map((perm) => {
                const assignedRoles = roles.filter(role => role.permissions.includes(perm.slug));
                
                return (
                  <div
                    key={perm.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{perm.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{perm.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <code className="text-xs bg-white text-gray-600 px-2 py-1 rounded border border-gray-200">{perm.slug}</code>
                        <span className="text-xs text-gray-500">
                          • {assignedRoles.length} role{assignedRoles.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <Button 
                        size="xs" 
                        variant="ghost" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleView(perm);
                        }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </Button>
                      <Button 
                        size="xs" 
                        variant="ghost" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(perm);
                        }}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </ViewModal>

      {/* All Permissions Table */}
      <Card title="All Permissions" subtitle="Complete list of system permissions">
        <Table
          data={permissions}
          columns={columns}
          searchable={true}
          searchPlaceholder="Search permissions..."
          paginated={true}
          pageSize={10}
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
      </Card>

      {/* View Modal */}
      <ViewModal
        isOpen={showViewModal}
        onClose={() => setShowViewModal(false)}
        title="Permission Details"
        size="md"
      >
        {selectedPermission && (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Permission Name</h3>
              <p className="text-base text-gray-900 font-medium">{selectedPermission.name}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Slug</h3>
              <code className="text-sm bg-gray-100 text-gray-800 px-3 py-1 rounded">{selectedPermission.slug}</code>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Module</h3>
              <Badge variant="default">{selectedPermission.module}</Badge>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Description</h3>
              <p className="text-base text-gray-900">{selectedPermission.description}</p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-medium text-gray-500 mb-3">Assigned to Roles</h3>
              {(() => {
                const assignedRoles = roles.filter(role => role.permissions.includes(selectedPermission.slug));
                return assignedRoles.length > 0 ? (
                  <div className="space-y-2">
                    {assignedRoles.map(role => (
                      <div key={role.id} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{role.name}</p>
                          <p className="text-xs text-gray-500">{role.userCount} users</p>
                        </div>
                        {role.isSystem && <Badge variant="info" size="xs">System</Badge>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">Not assigned to any role</p>
                );
              })()}
            </div>
          </div>
        )}
      </ViewModal>

      {/* Create Modal */}
      <FormModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleSubmitCreate}
        title="Create New Permission"
        submitText="Create Permission"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Permission Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., View Dashboard"
            required
          />
          <Input
            label="Slug"
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="e.g., view_dashboard"
            helperText="Use lowercase with underscores"
            required
          />
          <Input
            label="Module"
            type="text"
            value={formData.module}
            onChange={(e) => setFormData({ ...formData, module: e.target.value })}
            placeholder="e.g., Dashboard"
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what this permission allows..."
              rows={3}
              className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </FormModal>

      {/* Edit Modal */}
      <FormModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSubmit={handleSubmitEdit}
        title="Edit Permission"
        submitText="Update Permission"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Permission Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            label="Slug"
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            disabled
            helperText="Slug cannot be changed"
          />
          <Input
            label="Module"
            type="text"
            value={formData.module}
            onChange={(e) => setFormData({ ...formData, module: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </FormModal>

      {/* Delete Confirmation */}
      <AlertModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Delete Permission"
        message={`Are you sure you want to delete the permission "${selectedPermission?.name}"? This will remove it from all roles.`}
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
};

export default PermissionsPage;
