import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RoleContextType, RoleAssignment, Employee, RoleType, Business } from '../types';
import { DUMMY_EMPLOYEES } from '../data/dummyData';

const RoleContext = createContext<RoleContextType | undefined>(undefined);

type RoleProviderProps = {
  children: ReactNode;
};

export const RoleProvider= ({ children }: RoleProviderProps) => {
  const [roleAssignments, setRoleAssignments] = useState<RoleAssignment[]>([]);
  const [employees] = useState<Employee[]>(DUMMY_EMPLOYEES);

  const addRoleAssignment = (assignment: Omit<RoleAssignment, 'assignedDate'>) => {
    const newAssignment: RoleAssignment = {
      ...assignment,
      assignedDate: new Date().toISOString()
    };
    setRoleAssignments(prev => [...prev, newAssignment]);
  };

  const removeRoleAssignment = (employeeId: string, role: RoleType) => {
    setRoleAssignments(prev => {
      const updatedAssignments = [];
      
      for (let i = 0; i < prev.length; i++) {
        const assignment = prev[i];
        
        const isEmployeeMatch = assignment.employeeId === employeeId;
        const isRoleMatch = assignment.role === role;
        const shouldRemove = isEmployeeMatch && isRoleMatch;
      
        if (!shouldRemove) {
          updatedAssignments.push(assignment);
        }
      }
      
      return updatedAssignments;
    });
  };

  const updateRoleAssignment = (employeeId: string, role: RoleType, businesses: Business[]) => {
    setRoleAssignments(prev => {
      const updatedAssignments = [];
      
      for (let i = 0; i < prev.length; i++) {
        const assignment = prev[i];
        
        const isEmployeeMatch = assignment.employeeId === employeeId;
        const isRoleMatch = assignment.role === role;
        const shouldUpdate = isEmployeeMatch && isRoleMatch;
        
        if (shouldUpdate) {
          const updatedAssignment = {
            employeeId: assignment.employeeId,
            role: assignment.role,
            assignedDate: assignment.assignedDate,
            businesses: businesses 
          };
          updatedAssignments.push(updatedAssignment);
        } else {
          updatedAssignments.push(assignment);
        }
      }
      
      return updatedAssignments;
    });
  };
  
  const getEmployeeById = (id: string): Employee | undefined => {
    return employees.find(emp => emp.id === id);
  };

  const getAssignmentsByRole = (role: RoleType): RoleAssignment[] => {
    return roleAssignments.filter(assignment => assignment.role === role);
  };

  const getAllRoleAssignmentsWithDetails = () => {
    return roleAssignments.map(assignment => {
      const employee = getEmployeeById(assignment.employeeId);
      return {
        ...employee,
        ...assignment
      };
    });
  };

  return (
    <RoleContext.Provider
      value={{
        roleAssignments,
        employees,
        addRoleAssignment,
        removeRoleAssignment,
        updateRoleAssignment,
        getEmployeeById,
        getAssignmentsByRole,
        getAllRoleAssignmentsWithDetails
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};

export const useRoleContext = () => {
  const context = useContext(RoleContext);
  return context;
};