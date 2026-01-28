
import React, { useState } from 'react';
import { Search, MapPin, Star, Clock } from 'lucide-react';
import { CATEGORIES, MOCK_RESTAURANTS } from '../constants';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('1');
  const navigate = useNavigate();

  return (
    <div className="px-5 pt-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-0.5">
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Delivery to</p>
          <div className="flex items-center space-x-1 cursor-pointer">
            <MapPin size={16} className="text-emerald-600" />
            <span className="font-semibold text-gray-800">4510 Maplewood Ave</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold overflow-hidden">
          <img src="https://picsum.photos/seed/user/100/100" alt="avatar" />
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search for dishes, restaurants..."
          className="block w-full pl-10 pr-3 py-3 bg-gray-100 border-none rounded-2xl text-sm placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
        />
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Categories</h2>
          <button className="text-xs text-emerald-600 font-medium">See All</button>
        </div>
        <div className="flex space-x-4 overflow-x-auto no-scrollbar py-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex flex-col items-center space-y-2 flex-shrink-0 transition-all ${
                activeCategory === cat.id ? 'scale-105' : 'opacity-80'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                activeCategory === cat.id ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700'
              }`}>
                {cat.icon}
              </div>
              <span className={`text-[11px] font-medium ${
                activeCategory === cat.id ? 'text-emerald-700' : 'text-gray-500'
              }`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Nearby Stores */}
      <div className="space-y-4 pb-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Nearby Stores</h2>
          <button className="text-xs text-emerald-600 font-medium">View map</button>
        </div>
        <div className="space-y-6">
          {MOCK_RESTAURANTS.map((res) => (
            <div 
              key={res.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 active:scale-[0.98] transition-transform cursor-pointer"
              onClick={() => navigate(`/restaurant/${res.id}`)}
            >
              <div className="relative h-44">
                <img src={res.image} alt={res.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center space-x-1 shadow-sm">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold">{res.rating}</span>
                </div>
                {res.deliveryFee === 0 && (
                  <div className="absolute bottom-3 left-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Free Delivery
                  </div>
                )}
              </div>
              <div className="p-4 space-y-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-gray-800 text-base">{res.name}</h3>
                  <div className="flex items-center text-gray-400 space-x-1">
                    <Clock size={14} />
                    <span className="text-xs">{res.deliveryTime}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{res.categories.join(' • ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
