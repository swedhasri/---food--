
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../App';

const Cart: React.FC = () => {
  const { cart, addToCart, removeFromCart, getTotal } = useCart();
  const navigate = useNavigate();
  const total = getTotal();
  const deliveryFee = 2.00;
  const grandTotal = total + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-10 text-center space-y-6">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-4xl">
          🛍️
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-gray-800">Your cart is empty</h2>
          <p className="text-gray-500 text-sm">Looks like you haven't added anything to your cart yet.</p>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-100"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-40">
      <div className="p-5 flex items-center space-x-4">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Your Cart</h1>
      </div>

      <div className="px-5 space-y-6">
        {/* Items */}
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.product.id} className="flex space-x-4 items-center">
              <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-2xl object-cover" />
              <div className="flex-1 space-y-1">
                <div className="flex justify-between">
                  <h4 className="font-bold text-gray-800">{item.product.name}</h4>
                  <button className="text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-emerald-700">${(item.product.price * item.quantity).toFixed(2)}</span>
                  <div className="flex items-center bg-gray-100 rounded-xl px-2 py-1 space-x-3">
                    <button onClick={() => removeFromCart(item.product.id)} className="p-1 hover:bg-white rounded-lg transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => addToCart(item.product, item.restaurantId)} className="p-1 hover:bg-white rounded-lg transition-colors">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo Code */}
        <div className="bg-gray-50 p-4 rounded-2xl flex items-center space-x-3">
          <span className="text-xl">🎟️</span>
          <input 
            type="text" 
            placeholder="Enter promo code" 
            className="bg-transparent border-none focus:ring-0 text-sm flex-1 font-medium" 
          />
          <button className="text-emerald-600 font-bold text-sm">Apply</button>
        </div>

        {/* Summary */}
        <div className="space-y-3 pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Subtotal</span>
            <span className="font-bold text-gray-700">${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Delivery Fee</span>
            <span className="font-bold text-gray-700">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-200">
            <span className="font-bold text-gray-800">Total</span>
            <span className="text-xl font-bold text-emerald-700">${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Footer Checkout */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 z-50 max-w-md mx-auto">
        <button 
          onClick={() => navigate('/checkout')}
          className="w-full bg-emerald-600 text-white h-14 rounded-2xl flex items-center justify-center space-x-3 shadow-xl shadow-emerald-100 font-bold text-lg active:scale-95 transition-transform"
        >
          <span>Checkout</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default Cart;
