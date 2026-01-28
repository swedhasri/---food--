
import React from 'react';
import { Settings, History, MapPin, CreditCard, ChevronRight, HelpCircle, LogOut } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';

const Profile: React.FC = () => {
  const menuItems = [
    { icon: <MapPin size={18} />, label: 'My Addresses', value: '3 addresses' },
    { icon: <CreditCard size={18} />, label: 'Payment Methods', value: '2 cards' },
    { icon: <Settings size={18} />, label: 'App Settings', value: null },
    { icon: <HelpCircle size={18} />, label: 'Help Center', value: null },
  ];

  return (
    <div className="px-5 pt-10 pb-20 space-y-8">
      {/* User Header */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <img 
            src="https://picsum.photos/seed/user/200/200" 
            alt="Profile" 
            className="w-24 h-24 rounded-[32px] border-4 border-emerald-50 object-cover shadow-lg"
          />
          <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-1.5 rounded-xl border-2 border-white">
            <Settings size={14} />
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-xl font-bold text-gray-800">Alex Thompson</h1>
          <p className="text-sm text-gray-400">alex.t@example.com</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Orders', val: '24' },
          { label: 'Coupons', val: '2' },
          { label: 'Credits', val: '$12' },
        ].map((stat) => (
          <div key={stat.label} className="bg-gray-50 p-4 rounded-2xl text-center">
            <p className="text-lg font-bold text-emerald-700">{stat.val}</p>
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Order History Preview */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
          <button className="text-xs text-emerald-600 font-medium">View All</button>
        </div>
        <div className="space-y-4">
          {MOCK_ORDERS.map((order) => (
            <div key={order.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center space-x-4 shadow-sm">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-xl">
                🍔
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 text-sm">{order.restaurantName}</h4>
                <p className="text-xs text-gray-400">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800 text-sm">${order.total}</p>
                <p className="text-[10px] text-emerald-600 font-bold uppercase">{order.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings Menu */}
      <div className="space-y-2">
        {menuItems.map((item) => (
          <button 
            key={item.label}
            className="w-full bg-white flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="text-gray-400">{item.icon}</div>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </div>
            <div className="flex items-center space-x-2">
              {item.value && <span className="text-xs text-gray-400">{item.value}</span>}
              <ChevronRight size={16} className="text-gray-300" />
            </div>
          </button>
        ))}
      </div>

      {/* Logout */}
      <button className="w-full flex items-center justify-center space-x-2 text-red-500 font-bold py-4 rounded-2xl border border-red-50 active:bg-red-50 transition-colors">
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Profile;
