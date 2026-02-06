import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, ShoppingBag, Home, Clock, User, ChevronRight, 
  Plus, Minus, MapPin, Star, Info, Calendar, CheckCircle2, 
  Trash2, Bell, Menu, Gift, CreditCard, Zap, ShieldCheck, 
  MessageSquare, Sparkles, Leaf, ArrowRight, X
} from 'lucide-react';

// --- Static Data for Services and Garments ---
const SERVICES = [
  { id: 'wf', name: 'Wash & Fold', icon: '🧺', price: 59, unit: 'kg', description: 'Everyday wear, returned fresh and folded.', popular: true },
  { id: 'wi', name: 'Wash & Iron', icon: '👕', price: 89, unit: 'kg', description: 'Washed, dried, and crisp steam-ironed.' },
  { id: 'dc', name: 'Dry Cleaning', icon: '👔', price: 99, unit: 'pc', description: 'Specialized care for suits, silks, and woolens.', popular: true },
  { id: 'si', name: 'Steam Ironing', icon: '💨', price: 15, unit: 'pc', description: 'Wrinkle-free finish for your formals.' },
  { id: 'sc', name: 'Shoe Spa', icon: '👟', price: 199, unit: 'pair', description: 'Deep cleaning for sneakers and formals.' },
  { id: 'ba', name: 'Bag Spa', icon: '👜', price: 299, unit: 'pc', description: 'Premium leather and fabric restoration.' },
];

const ITEMS = [
  { id: 1, name: 'Premium Shirt', category: 'dc', price: 99, icon: '👕' },
  { id: 2, name: 'Denim Trousers', category: 'dc', price: 120, icon: '👖' },
  { id: 3, name: 'Designer Saree', category: 'dc', price: 250, icon: '🥻' },
  { id: 4, name: '2-Piece Suit', category: 'dc', price: 450, icon: '🧥' },
  { id: 5, name: 'Duvet / Blanket', category: 'dc', price: 300, icon: '🛌' },
];

const BANNERS = [
  { id: 1, title: 'FLAT 50% OFF', subtitle: 'On your first Sudz. order', color: 'from-indigo-600 to-blue-700', code: 'SUDZ50' },
  { id: 2, title: 'FREE PICKUP', subtitle: 'On orders above ₹299 today', color: 'from-orange-500 to-rose-600', code: 'FREEDROP' },
  { id: 3, title: 'SHOE SPA DAY', subtitle: 'Clean 2 pairs, get 1 free', color: 'from-emerald-500 to-teal-700', code: 'STEPUP' },
];

/**
 * App Component
 * Handles state for navigation, cart, and orders.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);
  const bannerRef = useRef(null);

  // Auto-scroll logic for top banners
  useEffect(() => {
    if (activeTab !== 'home') return;
    const interval = setInterval(() => {
      if (bannerRef.current) {
        const nextIndex = (currentBanner + 1) % BANNERS.length;
        const scrollAmount = bannerRef.current.offsetWidth * nextIndex;
        bannerRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
        setCurrentBanner(nextIndex);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [currentBanner, activeTab]);

  // Cart Management Functions
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (!existing) return prev;
      if (existing.qty > 1) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty - 1 } : c);
      return prev.filter(c => c.id !== item.id);
    });
  };

  // Calculations for total price
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.qty), 0), [cart]);

  // Order Placement logic
  const placeOrder = () => {
    const newOrder = {
      id: `SDZ${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: cartTotal + 15,
      status: 'Partner Assigned'
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    setShowCheckoutSuccess(true);
    setTimeout(() => {
      setShowCheckoutSuccess(false);
      setActiveTab('orders');
    }, 2500);
  };

  // --- View Components ---

  const renderHome = () => (
    <div className="px-5 pt-6 pb-32 space-y-7 animate-in fade-in duration-500">
      {/* Brand Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-xl shadow-indigo-100">
            <Sparkles size={20} fill="white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-indigo-950 italic">Sudz.</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest -mt-1">HSR Layout, BLR</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2.5 bg-gray-50 rounded-2xl text-gray-700 shadow-sm relative active:scale-90 transition-transform">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-10 h-10 bg-indigo-50 border-2 border-white rounded-2xl shadow-md overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="user" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600" size={18} />
        <input 
          type="text" 
          placeholder="SEARCH SERVICES..." 
          className="w-full bg-gray-50 border-none rounded-3xl py-4 pl-12 pr-4 text-[12px] font-black tracking-widest uppercase outline-none shadow-inner transition-all focus:bg-white focus:ring-2 focus:ring-indigo-100" 
        />
      </div>

      {/* Banner Carousel */}
      <div ref={bannerRef} className="flex overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory space-x-4">
        {BANNERS.map(banner => (
          <div key={banner.id} className={`bg-gradient-to-br ${banner.color} min-w-full p-7 rounded-[40px] text-white flex flex-col justify-between h-44 relative overflow-hidden snap-center shadow-lg`}>
            <div>
              <h2 className="text-2xl font-black italic tracking-tighter leading-none">{banner.title}</h2>
              <p className="text-[11px] font-bold opacity-80 mt-1 uppercase tracking-widest">{banner.subtitle}</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/30 text-[10px] font-black">{banner.code}</div>
              <ArrowRight className="bg-white text-indigo-600 p-2 rounded-full" size={20} strokeWidth={4} />
            </div>
          </div>
        ))}
      </div>

      {/* Services Section */}
      <section>
        <h2 className="text-lg font-black text-indigo-950 tracking-tighter italic mb-4">Fabric Care Services</h2>
        <div className="grid grid-cols-2 gap-4">
          {SERVICES.map(s => (
            <div 
              key={s.id} 
              onClick={() => s.id === 'dc' ? setSelectedService(s) : addToCart(s)} 
              className="bg-white p-5 rounded-[36px] border border-gray-50 shadow-sm active:scale-95 transition-all cursor-pointer relative flex flex-col h-full hover:shadow-xl group"
            >
              <div className="text-4xl mb-4 bg-indigo-50 w-14 h-14 flex items-center justify-center rounded-3xl shadow-inner group-hover:bg-indigo-600 group-hover:text-white transition-colors">{s.icon}</div>
              <h3 className="font-black text-indigo-950 text-sm tracking-tighter leading-none mb-1">{s.name}</h3>
              <p className="text-gray-400 text-[10px] font-bold leading-tight mb-4 flex-grow line-clamp-2">{s.description}</p>
              <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                <span className="text-indigo-600 font-black text-sm tracking-tighter">₹{s.price}</span>
                <div className="bg-indigo-600 text-white p-1.5 rounded-xl shadow-lg shadow-indigo-100"><Plus size={16} strokeWidth={3} /></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderCart = () => (
    <div className="px-5 pt-8 pb-32 space-y-7 animate-in slide-in-from-bottom duration-500">
       <h1 className="text-3xl font-black text-indigo-950 tracking-tighter italic">Basket Summary</h1>
       {cart.length === 0 ? (
         <div className="py-20 text-center space-y-6">
            <ShoppingBag size={64} className="mx-auto text-gray-100" />
            <p className="text-gray-400 font-black text-[11px] uppercase tracking-widest">Basket is dry! Add services.</p>
         </div>
       ) : (
         <div className="space-y-6">
            <div className="bg-white rounded-[40px] p-6 shadow-sm border border-gray-50 space-y-6">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-2xl shadow-inner">{item.icon || '👕'}</div>
                    <div>
                      <h4 className="font-black text-indigo-950 text-sm leading-none italic">{item.name}</h4>
                      <p className="text-[10px] text-indigo-600 font-black uppercase tracking-widest mt-1">₹{item.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                     <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
                       <button onClick={() => removeFromCart(item)} className="p-1.5 text-gray-400"><Minus size={14} /></button>
                       <span className="font-black text-xs w-4 text-center">{item.qty}</span>
                       <button onClick={() => addToCart(item)} className="p-1.5 text-gray-400"><Plus size={14} /></button>
                     </div>
                     <span className="font-black text-indigo-950 text-sm w-12 text-right">₹{item.price * item.qty}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-indigo-950 text-white rounded-[40px] p-8 shadow-2xl space-y-4">
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60"><span>Items Total</span><span>₹{cartTotal}</span></div>
               <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60"><span>Service Fee</span><span>₹15</span></div>
               <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <div><p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Total Pay</p><p className="text-4xl font-black tracking-tighter italic leading-none">₹{cartTotal + 15}</p></div>
                  <button onClick={placeOrder} className="bg-white text-indigo-950 px-8 py-4 rounded-3xl font-black text-[12px] uppercase tracking-widest shadow-xl active:scale-95 transition-transform">Confirm</button>
               </div>
            </div>
         </div>
       )}
    </div>
  );

  const renderOrders = () => (
    <div className="px-5 pt-8 pb-32 space-y-7 min-h-screen bg-gray-50/50 animate-in slide-in-from-bottom duration-500">
       <h1 className="text-3xl font-black text-indigo-950 tracking-tighter italic">Active Sudz.</h1>
       {orders.length === 0 ? (
         <div className="py-20 text-center"><p className="text-gray-300 font-black uppercase tracking-widest text-xs">No active bookings.</p></div>
       ) : (
         orders.map(order => (
           <div key={order.id} className="bg-white rounded-[40px] p-7 shadow-sm border border-gray-100 space-y-5 group hover:shadow-xl transition-all">
              <div className="flex justify-between items-start">
                <div><h3 className="font-black text-indigo-950 text-xl tracking-tighter italic">#{order.id}</h3><p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{order.date}</p></div>
                <div className="bg-indigo-600 text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest animate-pulse">{order.status}</div>
              </div>
              <div className="flex items-center justify-between py-4 border-y border-gray-50 border-dashed">
                <div className="flex -space-x-4">
                  {order.items.slice(0, 3).map((it, idx) => (
                    <div key={idx} className="w-12 h-12 rounded-2xl bg-white border-4 border-gray-50 flex items-center justify-center text-xl shadow-inner">{it.icon || '👕'}</div>
                  ))}
                </div>
                <span className="text-indigo-600 font-black text-xl italic tracking-tighter">₹{order.total}</span>
              </div>
              <button className="w-full bg-indigo-950 text-white py-4 rounded-3xl font-black text-[11px] uppercase tracking-[3px] shadow-lg italic hover:bg-black transition-colors">Live Track</button>
           </div>
         ))
       )}
    </div>
  );

  return (
    <div className="flex justify-center bg-gray-50 min-h-screen overflow-x-hidden selection:bg-indigo-100 antialiased">
      <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl flex flex-col">
        {/* Main View Area */}
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          {activeTab === 'home' && renderHome()}
          {activeTab === 'cart' && renderCart()}
          {activeTab === 'orders' && renderOrders()}
          {activeTab === 'profile' && (
            <div className="px-7 pt-14 pb-32 text-center space-y-12">
               <div className="relative inline-block group">
                <div className="w-36 h-36 bg-white rounded-[48px] mx-auto flex items-center justify-center border-4 border-indigo-50 shadow-2xl overflow-hidden group-hover:scale-105 transition-all duration-700">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="user" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-3 rounded-2xl shadow-xl text-white border-4 border-white animate-bounce"><Star size={18} fill="white" /></div>
              </div>
              <div>
                <h2 className="text-3xl font-black tracking-tighter italic text-indigo-950 uppercase">Aditya V.</h2>
                <p className="text-[11px] text-gray-400 font-black uppercase tracking-[4px] mt-2 opacity-60 italic">Elite Sudz Member</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-left">
                <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100"><p className="text-2xl font-black text-indigo-950">24</p><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Completed</p></div>
                <div className="bg-indigo-600 p-6 rounded-[32px] shadow-xl text-white"><p className="text-2xl font-black">₹1.2k</p><p className="text-[10px] font-black uppercase opacity-60 tracking-widest">Savings</p></div>
              </div>
              <button className="w-full py-8 text-rose-500 font-black text-[10px] uppercase tracking-[6px] opacity-40 hover:opacity-100 transition-opacity italic underline underline-offset-8">Logout Session</button>
            </div>
          )}
        </main>

        {/* Bottom Navbar */}
        <nav className="fixed bottom-0 left-0 right-0 flex justify-center z-50 pointer-events-none px-4 mb-4">
          <div className="w-full max-w-md bg-white/90 backdrop-blur-xl border border-gray-100 flex justify-around py-4 pb-7 pointer-events-auto shadow-2xl rounded-[32px]">
            {[{ id: 'home', icon: Home, label: 'Home' }, { id: 'orders', icon: Clock, label: 'Track' }, { id: 'cart', icon: ShoppingBag, label: 'Basket', count: cart.length }, { id: 'profile', icon: User, label: 'Account' }].map(tab => (
              <button key={tab.id} onClick={() => { setActiveTab(tab.id); setSelectedService(null); }} className={`relative flex flex-col items-center space-y-1 transition-all ${activeTab === tab.id ? 'text-indigo-600 scale-110' : 'text-gray-400'}`}>
                <div className={`${activeTab === tab.id ? 'bg-indigo-50 p-2 rounded-2xl shadow-inner' : ''}`}><tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.5 : 2} /></div>
                <span className="text-[10px] font-black tracking-tight uppercase">{tab.label}</span>
                {tab.count > 0 && <span className="absolute -top-1 right-0 bg-rose-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center border-2 border-white font-black">{tab.count}</span>}
              </button>
            ))}
          </div>
        </nav>

        {/* Service Item Selection Overlay */}
        {selectedService && (
          <div className="fixed inset-0 z-[70] flex justify-center bg-indigo-950/40 backdrop-blur-md animate-in fade-in">
            <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl rounded-t-[44px] animate-in slide-in-from-bottom">
              <div className="p-7 flex items-center justify-between border-b border-gray-50 bg-white sticky top-0 rounded-t-[44px]">
                <button onClick={() => setSelectedService(null)} className="p-2 bg-gray-50 rounded-2xl text-indigo-600 transition-transform active:scale-90"><ChevronRight size={24} className="rotate-180" strokeWidth={4} /></button>
                <h1 className="text-xl font-black text-indigo-950 tracking-tighter italic">{selectedService.name}</h1>
                <div className="bg-indigo-600 text-white p-2.5 rounded-2xl shadow-lg"><Sparkles size={20} /></div>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                {ITEMS.map(item => {
                  const inCart = cart.find(c => c.id === item.id);
                  return (
                    <div key={item.id} className="group flex items-center justify-between p-5 bg-white border border-gray-100 rounded-[34px] shadow-sm hover:border-indigo-100 transition-all">
                      <div className="flex items-center space-x-5">
                        <div className="w-14 h-14 bg-gray-50 rounded-[22px] flex items-center justify-center text-3xl shadow-inner group-hover:rotate-6 transition-transform">{item.icon}</div>
                        <div><h4 className="font-black text-indigo-950 text-base tracking-tighter leading-none italic mb-1.5">{item.name}</h4><p className="text-[11px] text-indigo-600 font-black uppercase tracking-widest">₹{item.price}</p></div>
                      </div>
                      <div className="flex items-center">
                        {inCart ? (
                          <div className="flex items-center bg-indigo-950 text-white rounded-[20px] p-2 space-x-5 shadow-2xl animate-in zoom-in-95">
                            <button onClick={() => removeFromCart(item)} className="p-1.5 bg-white/10 rounded-xl"><Minus size={14} strokeWidth={4} /></button>
                            <span className="font-black text-sm w-4 text-center">{inCart.qty}</span>
                            <button onClick={() => addToCart(item)} className="p-1.5 bg-white/10 rounded-xl"><Plus size={14} strokeWidth={4} /></button>
                          </div>
                        ) : (
                          <button onClick={() => addToCart(item)} className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-[22px] text-[11px] font-black hover:bg-indigo-600 hover:text-white transition-all shadow-md uppercase tracking-[2px] active:scale-90">Add</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {cart.length > 0 && (
                <div className="p-8 bg-white border-t border-gray-50 shadow-[0_-20px_50px_rgba(0,0,0,0.12)]">
                  <button onClick={() => setSelectedService(null)} className="w-full bg-indigo-600 text-white py-6 rounded-[30px] font-black flex items-center justify-between px-9 shadow-[0_20px_40px_rgba(79,70,229,0.3)] active:scale-95 transition-all">
                    <span className="text-xs font-black uppercase tracking-[4px] italic">Go to basket</span>
                    <ChevronRight size={24} strokeWidth={5} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Checkout Success Popup */}
        {showCheckoutSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-indigo-950/40 backdrop-blur-md animate-in fade-in">
            <div className="bg-white rounded-[50px] p-12 text-center space-y-6 scale-up shadow-2xl w-full max-w-[320px] relative overflow-hidden border border-indigo-50">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600"></div>
              <div className="w-24 h-24 bg-emerald-50 rounded-[35px] flex items-center justify-center mx-auto text-emerald-500 shadow-inner"><CheckCircle2 size={56} strokeWidth={3} /></div>
              <h2 className="text-3xl font-black tracking-tighter italic text-indigo-950 uppercase leading-none">Fresh Sudz!</h2>
              <p className="text-[11px] text-gray-400 font-black uppercase tracking-[4px] mt-2">Agent arriving in 12 Minutes</p>
            </div>
          </div>
        )}

        {/* Global Styles */}
        <style dangerouslySetInnerHTML={{ __html: `
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          
          body { font-family: 'Plus Jakarta Sans', sans-serif; }
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          
          @keyframes scaleUp { from { transform: scale(0.85); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          .scale-up { animation: scaleUp 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
          
          .animate-in { animation-duration: 0.5s; animation-fill-mode: both; }
          .fade-in { animation-name: fadeIn; }
          .slide-in-from-bottom { animation-name: slideInFromBottom; }
          .zoom-in { animation-name: zoomIn; }
          
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes slideInFromBottom { from { transform: translateY(100%); } to { transform: translateY(0); } }
          @keyframes zoomIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        `}} />
      </div>
    </div>
  );
}