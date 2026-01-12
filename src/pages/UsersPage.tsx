import React from 'react';
import { useRoleContext } from '../context/RoleContext';
import { Table } from '../components/shared/Table';
import { Button } from '../components/shared/Button';

export const UsersPage: React.FC = () => {
  const { getAllRoleAssignmentsWithDetails } = useRoleContext();

  const tableData = getAllRoleAssignmentsWithDetails();

  const columns = [
    {
      header: 'Employee ID',
      accessor: 'id'
    },
    {
      header: 'Name',
      accessor: 'name'
    },
    {
      header: 'Department',
      accessor: 'department'
    },
    {
      header: 'Role',
      accessor: 'role',
      render: (role: string) => (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
          {role}
        </span>
      )
    },
    {
      header: 'Businesses',
      accessor: 'businesses',
      render: (businesses?: string[]) => {
        if (!businesses || businesses.length === 0) return '-';
        return (
          <div className="flex flex-wrap gap-1">
            {businesses.map((business, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {business}
              </span>
            ))}
          </div>
        );
      }
    },
    {
      header: 'Assigned Date',
      accessor: 'assignedDate',
      render: (date: string) => new Date(date).toLocaleDateString()
    },
    {
      header: 'Access Management',
      accessor: 'id',
      render: (_: any, row: any) => (
        <div className="flex gap-2">
          <Button 
            variant="success" 
            className="text-sm px-3 py-1"
            onClick={() => console.log('Allow access for', row.id, row.role)}
          >
            Allow Access
          </Button>
          <Button 
            variant="danger" 
            className="text-sm px-3 py-1"
            onClick={() => console.log('Deny access for', row.id, row.role)}
          >
            Deny Access
          </Button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Users Management</h1>
        <p className="text-gray-600 mt-2">
          Manage individual role access for all employees
        </p>
      </div>

      <Table
        columns={columns}
        data={tableData}
        emptyMessage="No users with assigned roles yet"
      />
    </div>
  );
};