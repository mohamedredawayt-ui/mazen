import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: '📊', label: 'لوحة التحكم' },
    { path: '/bookings', icon: '📅', label: 'الحجوزات' },
    { path: '/workers', icon: '👷', label: 'العاملات' },
    { path: '/visitors', icon: '👥', label: 'الزوار' },
  ];

  return (
    <div className="bg-gradient-to-b from-blue-600 to-blue-800 text-white w-64 flex-shrink-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-center">🏠 نظام الحجز</h1>
        <p className="text-blue-200 text-center text-sm mt-2">لوحة التحكم الإدارية</p>
      </div>
      
      <nav className="mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-6 py-3 transition-colors ${
              location.pathname === item.path
                ? 'bg-white text-blue-600 border-r-4 border-blue-600'
                : 'text-white hover:bg-blue-700'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-0 w-64 p-6 border-t border-blue-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            👤
          </div>
          <div>
            <p className="font-medium">المسؤول</p>
            <p className="text-sm text-blue-200">مدير النظام</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
