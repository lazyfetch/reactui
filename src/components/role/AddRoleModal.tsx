import React, { useState } from 'react';
import { useRoleContext } from '../../context/RoleContext';
import { RoleType } from '../../types';
import { Button } from '../shared/Button';

interface AddRoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: RoleType;
}

export const AddRoleModal: React.FC<AddRoleModalProps> = ({ isOpen, onClose, role }) => {
  const [employeeId, setEmployeeId] = useState('');
  const [searchedEmployee, setSearchedEmployee] = useState(null);
  const [error, setError] = useState('');
  const { getEmployeeById, addRoleAssignment, roleAssignments } = useRoleContext();

  const handleSearch = () => {
    setError('');
    const employee = getEmployeeById(employeeId.trim());
    
    if (!employee) {
      setError('Employee not found');
      setSearchedEmployee(null);
      return;
    }

    const alreadyAssigned = roleAssignments.some(
      assignment => assignment.employeeId === employee.id && assignment.role === role
    );

    if (alreadyAssigned) {
      setError('Employee already assigned to this role');
      setSearchedEmployee(null);
      return;
    }

    setSearchedEmployee(employee);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchedEmployee) {
      setError('Please search for a valid employee first');
      return;
    }

    addRoleAssignment({
      employeeId: searchedEmployee.id,
      role: role
    });

    setEmployeeId('');
    setSearchedEmployee(null);
    setError('');
    onClose();
  };

  const handleClose = () => {
    setEmployeeId('');
    setSearchedEmployee(null);
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Add {role}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee ID
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Employee ID"
              />
              <Button type="button" onClick={handleSearch} variant="secondary">
                Search
              </Button>
            </div>
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          {searchedEmployee && (
            <div className="bg-gray-50 p-4 rounded-lg mb-4 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-gray-500">Name</p>
                  <p className="font-medium">{searchedEmployee.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-medium text-sm">{searchedEmployee.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Department</p>
                  <p className="font-medium">{searchedEmployee.department}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Designation</p>
                  <p className="font-medium">{searchedEmployee.designation}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="font-medium">{searchedEmployee.phoneNumber}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 justify-end">
            <Button type="button" onClick={handleClose} variant="secondary">
              Cancel
            </Button>
            <Button type="submit" disabled={!searchedEmployee}>
              Add {role}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};