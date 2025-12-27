import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiTool, FiHome, FiCalendar, FiCpu, FiFileText, FiUsers, FiEdit3 } from 'react-icons/fi';

const NavTabs = ({ onWorksheetClick, showWorksheetButton }) => {
  const location = useLocation();

  const tabs = [
    { path: '/maintenance', label: 'Maintenance', icon: FiTool },
    { path: '/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/calendar', label: 'Maintenance Calendar', icon: FiCalendar },
    { path: '/equipment', label: 'Equipment', icon: FiCpu },
    { path: '/reporting', label: 'Reporting', icon: FiFileText },
    { path: '/teams', label: 'Teams', icon: FiUsers },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  // Check if we're on a maintenance request detail page (not new)
  const isMaintenanceDetailPage = location.pathname.startsWith('/maintenance/') && 
                                   location.pathname !== '/maintenance' && 
                                   location.pathname !== '/maintenance/new';

  return (
    <div className="bg-white border-b border-gray-200 mb-4 md:mb-6 -mx-3 sm:-mx-4 lg:-mx-6 xl:-mx-8 px-3 sm:px-4 lg:px-6 xl:px-8">
      <div className="flex overflow-x-auto scrollbar-hide items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.path);
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex items-center space-x-1 md:space-x-2 px-3 md:px-6 py-3 md:py-4 border-b-2 transition-colors whitespace-nowrap ${
                active
                  ? 'border-primary-600 text-primary-600 font-semibold'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm md:text-base">{tab.label}</span>
            </Link>
          );
        })}
        {/* Worksheet Smart Button - shown on maintenance request detail pages */}
        {isMaintenanceDetailPage && showWorksheetButton && onWorksheetClick && (
          <button
            onClick={onWorksheetClick}
            className="ml-auto flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-2 md:py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap"
          >
            <FiEdit3 size={18} />
            <span className="text-sm md:text-base">Worksheet</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default NavTabs;

