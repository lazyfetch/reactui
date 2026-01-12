import React, { useState } from 'react';
import { useRoleContext } from '../../context/RoleContext';
import { RoleType, Business } from '../../types';
import { Table } from '../shared/Table';
import { Button } from '../shared/Button';
import { AddRoleModal } from './AddRoleModal';
import { BusinessHeadModal } from './BusinessHeadModal';
import { BUSINESS_LIST } from '../../data/dummyData';

interface RolePageProps {
  role: RoleType;
  title: string;
}

export const RolePage: React.FC<RolePageProps> = ({ role, title }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<string | null>(null);
  const { getAssignmentsByRole, getEmployeeById, removeRoleAssignment, updateRoleAssignment } = useRoleContext();

  const assignments = getAssignmentsByRole(role);

  const tableData = assignments.map(assignment => {
    const employee = getEmployeeById(assignment.employeeId);
    return {
      ...assignment,
      ...employee
    };
  });

  const handleBusinessToggle = (employeeId: string, business: Business, currentBusinesses: Business[]) => {
    const newBusinesses = currentBusinesses.includes(business)
      ? currentBusinesses.filter(b => b !== business)
      : [...currentBusinesses, business];
    
    updateRoleAssignment(employeeId, 'Business Head', newBusinesses);
  };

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
      header: 'Email',
      accessor: 'email'
    },
    {
      header: 'Department',
      accessor: 'department'
    },
    {
      header: 'Designation',
      accessor: 'designation'
    },
    {
      header: 'Phone',
      accessor: 'phoneNumber'
    },
    ...(role === 'Business Head'
      ? [
          {
            header: 'Businesses',
            accessor: 'businesses',
            render: (businesses: Business[], row: any) => {
              const isEditing = editingEmployee === row.id;
              
              if (isEditing) {
                return (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {BUSINESS_LIST.map((business) => (
                        <button
                          key={business}
                          onClick={() => handleBusinessToggle(row.id, business, businesses || [])}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                            businesses?.includes(business)
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          {business}
                        </button>
                      ))}
                    </div>
                    <Button
                      variant="secondary"
                      onClick={() => setEditingEmployee(null)}
                      className="text-xs px-2 py-1"
                    >
                      Done
                    </Button>
                  </div>
                );
              }
      
              return (
                <div className="flex flex-wrap gap-1">
                  {businesses?.map((business) => (
                    <span
                      key={business}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {business}
                    </span>
                  ))}
                </div>
              );
            }
          }
        ]
      : []),
    {
      header: 'Assigned Date',
      accessor: 'assignedDate',
      render: (date: string) => new Date(date).toLocaleDateString()
    },
    {
      header: 'Actions',
      accessor: 'id',
      render: (_: any, row: any) => (
        <div className="flex gap-2">
          {role === 'Business Head' && editingEmployee !== row.id && (
            <Button
              variant="secondary"
              onClick={() => setEditingEmployee(row.id)}
              className="text-sm"
            >
              Edit
            </Button>
          )}
          <Button
            variant="danger"
            onClick={() => removeRoleAssignment(row.id, role)}
            className="text-sm"
          >
            Remove
          </Button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          Add {role}
        </Button>
      </div>

      <Table
        columns={columns}
        data={tableData}
        emptyMessage={`No ${role}s assigned yet`}
      />

      {role === 'Business Head' ? (
        <BusinessHeadModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      ) : (
        <AddRoleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          role={role}
        />
      )}
    </div>
  );
};