import React, { useState } from 'react';
import { useRoleContext } from '../../context/RoleContext';
import { Business } from '../../types';
import { BUSINESS_LIST } from '../../data/dummyData';
import { Button } from '../shared/Button';

interface BusinessHeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BusinessHeadModal: React.FC<BusinessHeadModalProps> = ({ isOpen, onClose }) => {
  const [employeeId, setEmployeeId] = useState('');
  const [searchedEmployee, setSearchedEmployee] = useState<any>(null);
  const [selectedBusinesses, setSelectedBusinesses] = useState<Business[]>([]);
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
      assignment => assignment.employeeId === employee.id && assignment.role === 'Business Head'
    );

    if (alreadyAssigned) {
      setError('Employee already assigned as Business Head');
      setSearchedEmployee(null);
      return;
    }

    setSearchedEmployee(employee);
  };

  const handleBusinessToggle = (business: Business) => {
    setSelectedBusinesses(prev => {
    
      const isAlreadySelected = prev.includes(business);
      if (isAlreadySelected) 
      {
        const withoutBusiness = prev.filter(b => b !== business);
        return withoutBusiness;
      } 
      else 
      {
        const withBusiness = [...prev, business];
        return withBusiness;
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchedEmployee) {
      setError('Please search for a valid employee first');
      return;
    }

    if (selectedBusinesses.length === 0) {
      setError('Please select at least one business');
      return;
    }

    addRoleAssignment({
      employeeId: searchedEmployee.id,
      role: 'Business Head',
      businesses: selectedBusinesses
    });

    setEmployeeId('');
    setSearchedEmployee(null);
    setSelectedBusinesses([]);
    setError('');
    onClose();
  };

  const handleClose = () => {
    setEmployeeId('');
    setSearchedEmployee(null);
    setSelectedBusinesses([]);
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Add Business Head</h2>
        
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
            <>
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
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Businesses
                </label>
                <div className="flex flex-wrap gap-2">
                  {BUSINESS_LIST.map((business) => (
                    <button
                      key={business}
                      type="button"
                      onClick={() => handleBusinessToggle(business)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        selectedBusinesses.includes(business)
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {business}
                    </button>
                  ))}
                </div>
                {selectedBusinesses.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500 mb-1">Selected:</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedBusinesses.map((business) => (
                        <span
                          key={business}
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {business}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          <div className="flex gap-2 justify-end">
            <Button type="button" onClick={handleClose} variant="secondary">
              Cancel
            </Button>
            <Button type="submit" disabled={!searchedEmployee || selectedBusinesses.length === 0}>
              Add Business Head
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};