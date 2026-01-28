
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bike, Package, CheckCircle2, Clock, Phone, MessageSquare } from 'lucide-react';

const OrderTracking: React.FC = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState(1); // 0: accepted, 1: preparing, 2: on-the-way, 3: delivered

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(prev => (prev < 3 ? prev + 1 : prev));
    }, 10000); // Progress every 10s for demo
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { icon: <CheckCircle2 size={18} />, label: 'Order Accepted', time: '12:05 PM' },
    { icon: <Package size={18} />, label: 'Preparing food', time: '12:12 PM' },
    { icon: <Bike size={18} />, label: 'Rider is on the way', time: '12:20 PM' },
    { icon: <CheckCircle2 size={18} />, label: 'Order Delivered', time: '12:35 PM' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Map Placeholder */}
      <div className="h-[45vh] bg-emerald-50 relative overflow-hidden">
        {/* Simple map mock visualization */}
        <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-20 w-1 h-32 bg-emerald-900 rotate-45"></div>
            <div className="absolute top-40 left-0 w-full h-1 bg-emerald-900"></div>
            <div className="absolute top-20 right-10 w-1 h-40 bg-emerald-900 -rotate-12"></div>
        </div>
        
        <button 
          onClick={() => navigate('/')} 
          className="absolute top-6 left-5 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-800 z-10"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Pulsing marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute -inset-4 bg-emerald-500/20 rounded-full animate-ping"></div>
            <div className="relative bg-emerald-600 w-10 h-10 rounded-full flex items-center justify-center text-white border-4 border-white shadow-xl">
              <Bike size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Status Card */}
      <div className="flex-1 bg-white -mt-8 rounded-t-[40px] shadow-[0_-10px_30px_rgba(0,0,0,0.05)] p-6 z-20 overflow-y-auto">
        <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-6"></div>
        
        <div className="flex justify-between items-start mb-8">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-gray-800">Arriving in 15 mins</h2>
            <p className="text-sm text-gray-400">Order #ORD-999 • Burger Haven</p>
          </div>
          <div className="flex space-x-2">
            <button className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <MessageSquare size={18} />
            </button>
            <button className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center">
              <Phone size={18} />
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative pl-8 space-y-10">
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>
          {steps.map((step, i) => (
            <div key={i} className="relative flex justify-between items-center">
              <div className={`absolute -left-[31px] w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                i <= status ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-gray-100 text-gray-300'
              }`}>
                {step.icon}
              </div>
              <span className={`text-sm font-bold ${i <= status ? 'text-gray-800' : 'text-gray-300'}`}>
                {step.label}
              </span>
              <span className="text-[11px] font-medium text-gray-400">{step.time}</span>
            </div>
          ))}
        </div>

        {/* Rider Info */}
        <div className="mt-10 p-4 bg-gray-50 rounded-2xl flex items-center space-x-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
            <img src="https://picsum.photos/seed/rider/100/100" alt="rider" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-800 text-sm">Marcus Williams</h4>
            <div className="flex items-center space-x-1 text-[11px] text-gray-500">
               <span>4.9</span>
               <CheckCircle2 size={10} className="text-emerald-500" />
               <span>• Honda Vario • ABC 1234</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
