
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, Clock, Plus, Info } from 'lucide-react';
import { MOCK_RESTAURANTS } from '../constants';
import { useCart } from '../App';

const StoreDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const restaurant = MOCK_RESTAURANTS.find(r => r.id === id);
  const { addToCart, getItemCount } = useCart();

  if (!restaurant) return <div className="p-10 text-center">Store not found</div>;

  return (
    <div className="relative min-h-screen">
      {/* Top Banner */}
      <div className="h-64 relative">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-5 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg text-gray-800 z-10"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      {/* Info Card */}
      <div className="relative -mt-10 px-5">
        <div className="bg-white rounded-[32px] p-6 shadow-xl border border-gray-100 space-y-4">
          <div className="space-y-1 text-center">
            <h1 className="text-2xl font-bold text-gray-800">{restaurant.name}</h1>
            <p className="text-gray-500 text-sm">{restaurant.categories.join(' • ')}</p>
          </div>

          <div className="flex justify-around items-center py-2 border-y border-gray-50">
            <div className="flex flex-col items-center">
              <div className="flex items-center space-x-1 text-gray-800 font-bold">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span>{restaurant.rating}</span>
              </div>
              <span className="text-[10px] text-gray-400 uppercase font-medium">Rating</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center space-x-1 text-gray-800 font-bold">
                <Clock size={16} className="text-emerald-600" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <span className="text-[10px] text-gray-400 uppercase font-medium">Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-gray-800 font-bold">
                {restaurant.deliveryFee === 0 ? 'Free' : `$${restaurant.deliveryFee}`}
              </div>
              <span className="text-[10px] text-gray-400 uppercase font-medium">Fee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="px-5 mt-8 pb-32">
        <div className="flex space-x-6 overflow-x-auto no-scrollbar pb-2">
          {['Popular', 'Main Course', 'Sides', 'Drinks'].map((cat, i) => (
            <button key={cat} className={`text-sm font-bold whitespace-nowrap ${i === 0 ? 'text-emerald-600 border-b-2 border-emerald-600 pb-1' : 'text-gray-400'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-6">
          {restaurant.products.map((product) => (
            <div key={product.id} className="flex space-x-4 items-center bg-gray-50/50 p-3 rounded-2xl hover:bg-gray-50 transition-colors">
              <img src={product.image} alt={product.name} className="w-20 h-20 rounded-xl object-cover shadow-sm" />
              <div className="flex-1 space-y-1">
                <h4 className="font-bold text-gray-800">{product.name}</h4>
                <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p>
                <div className="flex justify-between items-center pt-1">
                  <span className="font-bold text-emerald-700">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => addToCart(product, restaurant.id)}
                    className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center active:scale-90 transition-transform shadow-md shadow-emerald-200"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Bottom Cart Bar */}
      {getItemCount() > 0 && (
        <div className="fixed bottom-20 left-0 right-0 px-5 z-40 max-w-md mx-auto pointer-events-none">
          <button 
            onClick={() => navigate('/cart')}
            className="pointer-events-auto w-full bg-emerald-600 text-white h-14 rounded-2xl flex items-center justify-between px-6 shadow-xl shadow-emerald-200 animate-bounce-subtle"
          >
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm">
                {getItemCount()}
              </div>
              <span className="font-bold">View Cart</span>
            </div>
            <span className="font-bold text-lg">$32.48</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default StoreDetails;
