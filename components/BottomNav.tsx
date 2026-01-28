
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../App';

const BottomNav: React.FC = () => {
  const { getItemCount } = useCart();
  const count = getItemCount();

  const navItems = [
    { to: '/', icon: <Home size={22} />, label: 'Home' },
    { to: '/search', icon: <Search size={22} />, label: 'Search' },
    { to: '/cart', icon: <ShoppingBag size={22} />, label: 'Cart', badge: count },
    { to: '/profile', icon: <User size={22} />, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 flex justify-around items-center py-2 px-4 z-50 max-w-md mx-auto shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => 
            `flex flex-col items-center justify-center space-y-1 w-full relative transition-colors ${
              isActive ? 'text-emerald-600 font-medium' : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          <div className="relative">
            {item.icon}
            {item.badge !== undefined && item.badge > 0 && (
              <span className="absolute -top-1 -right-2 bg-emerald-500 text-white text-[10px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center border-2 border-white">
                {item.badge}
              </span>
            )}
          </div>
          <span className="text-[10px]">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;

// Stub for lucide-react if not available globally, but we assume npm packages work.
// In this environment we'd usually use a CDN for icons if needed, but we'll try standard imports.
import { 
  Home as HomeIcon, 
  Search as SearchIcon, 
  ShoppingBag as ShoppingBagIcon, 
  User as UserIcon,
  Star,
  Clock,
  ChevronLeft,
  Plus,
  Minus,
  MapPin,
  CreditCard,
  Settings,
  History,
  CheckCircle2,
  Package,
  Bike
} from 'lucide-react';
