import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarItem {
  name: string;
  path: string;
}

const sidebarItems: SidebarItem[] = [
  { name: 'HR', path: '/hr' },
  { name: 'Finance Manager', path: '/finance-manager' },
  { name: 'Business Head', path: '/business-head' },
  { name: 'Exocomm', path: '/exocomm' },
  { name: 'Admin', path: '/admin' },
  { name: 'Users', path: '/users' }
];

export const Sidebar: React.FC = () => {
  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Role Management</h1>
      </div>
      <nav>
        <ul className="space-y-2">
          {sidebarItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `block px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};