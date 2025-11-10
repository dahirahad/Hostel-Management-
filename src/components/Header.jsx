import React from 'react';

/**
 * Header component with mobile menu button and user info
 * Provides consistent header across all pages
 */
const Header = ({ onMenuClick }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
        >
          <span className="sr-only">Open sidebar</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Page title - will be dynamic based on current route */}
        <div className="flex-1 lg:flex-none">
          <h2 className="text-2xl font-semibold text-gray-900">
            Hostel Management
          </h2>
        </div>

        {/* User info and notifications */}
        <div className="flex items-center space-x-4">
          {/* Notifications icon */}
          <button className="p-2 text-gray-400 hover:text-gray-500 relative">
            <span className="sr-only">View notifications</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-12a7 7 0 0 0-14 0v12h5l-5 5-5-5h5v-12a7 7 0 0 1 14 0v12z" />
            </svg>
            {/* Notification badge */}
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* User profile */}
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">HO</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-gray-700">Hostel Owner</p>
              <p className="text-xs text-gray-500">admin@hostel.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
