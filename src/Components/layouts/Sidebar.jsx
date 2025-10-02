import React from 'react';
import { menuItems } from './MenuItems';

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-48 bg-gray-100 border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-1">
          <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">C</span>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-800">capitalmind</div>
            <div className="text-xs font-semibold text-teal-500">premium</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors ${
                activeTab === item.id
                  ? 'bg-gray-200 text-gray-900 font-medium'
                  : 'text-gray-700 hover:bg-gray-150'
              }`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
