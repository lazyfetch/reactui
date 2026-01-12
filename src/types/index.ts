export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  phoneNumber: string;
}

export type RoleType = 'HR' | 'Finance Manager' | 'Business Head' | 'Exocomm' | 'Admin';

export type Business = 'Business A' | 'Business B' | 'Business C' | 'Business D';

export interface RoleAssignment {
  employeeId: string;
  role: RoleType;
  assignedDate: string;
  businesses?: Business[];

  
}

export interface RoleContextType {
  roleAssignments: RoleAssignment[];
  employees: Employee[];
  addRoleAssignment: (assignment: Omit<RoleAssignment, 'assignedDate'>) => void;
  removeRoleAssignment: (employeeId: string, role: RoleType) => void;
  updateRoleAssignment: (employeeId: string, role: RoleType, businesses: Business[]) => void;
  getEmployeeById: (id: string) => Employee | undefined;
  getAssignmentsByRole: (role: RoleType) => RoleAssignment[];
  getAllRoleAssignmentsWithDetails: () => any[];
}
