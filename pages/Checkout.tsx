
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../App';

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { clearCart, getTotal } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      clearCart();
      navigate('/tracking/ord-999');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="p-5 flex items-center space-x-4 bg-white">
        <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
      </div>

      <div className="p-5 space-y-6">
        {/* Delivery Address */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Delivery Address</h2>
          <div className="bg-white p-4 rounded-2xl flex items-center space-x-4 border border-emerald-100 shadow-sm">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 text-sm">Home</h3>
              <p className="text-xs text-gray-500">4510 Maplewood Ave, California, US</p>
            </div>
            <button className="text-emerald-600">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Payment Method */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Payment Method</h2>
          <div className="bg-white p-4 rounded-2xl flex items-center space-x-4 border border-gray-100">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 text-sm">Apple Pay</h3>
              <p className="text-xs text-gray-500">Default payment method</p>
            </div>
            <button className="text-gray-300">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-bold text-gray-800">Order Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold">${getTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Delivery</span>
              <span className="font-bold">$2.00</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-50">
              <span className="font-bold text-gray-800">Total Price</span>
              <span className="text-2xl font-bold text-emerald-600">${(getTotal() + 2).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Note to Rider */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Note to Rider</label>
          <textarea 
            placeholder="Gate code, drop at door, etc..." 
            className="w-full bg-white border border-gray-100 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-emerald-500 min-h-[100px]"
          ></textarea>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 z-50 max-w-md mx-auto">
        <button 
          onClick={handlePlaceOrder}
          disabled={isProcessing}
          className={`w-full h-14 rounded-2xl flex items-center justify-center space-x-3 font-bold text-lg transition-all ${
            isProcessing ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-emerald-600 text-white shadow-xl shadow-emerald-100 active:scale-95'
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : (
            <span>Place Order</span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
