import React, { useState, useEffect } from "react";
import { SearchIcon, BellIcon, ShoppingBagIcon, SparklesIcon, ClockIcon, CalendarIcon, HeartIcon, PlusIcon, ChevronRightIcon, TrendingUpIcon } from "../components/Icons";
import type { NavScreen } from "../App";

type Props = {
  userName: string;
  userRole?: "student" | "personnel";
  cartCount: number;
  activeOrderCount?: number;
  goToCart: () => void;
  goTo: (screen: NavScreen) => void;
  onAddFavoriteToCart: (item: { id: number; name: string; price: number; img: string }) => void;
};

const ANNOUNCEMENTS = [
  {
    id: 1,
    badge: "TODAY'S CHEF SPECIAL",
    badgeBg: "#10B981",
    title: "Grilled Bangus Combo with Salted Egg",
    subtitle: "Fresh batch prepared for 12:00 PM Lunch Rush · Only ₱60",
    image: "https://images.unsplash.com/photo-1537495988501-f9cd94a78f3e?w=800&h=400&fit=crop&auto=format",
    accent: "₱60 ONLY",
  },
  {
    id: 2,
    badge: "ADVANCE RESERVATION",
    badgeBg: "#2563EB",
    title: "Recess Break Pre-Orders Open (10:30 AM)",
    subtitle: "Skip the lines by placing your order 15 mins prior",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop&auto=format",
    accent: "FAST TRACK",
  },
  {
    id: 3,
    badge: "CAMPUS MEAL PROMO",
    badgeBg: "#F59E0B",
    title: "Afternoon Merienda Snack Combo",
    subtitle: "Pancit Canton + Iced Calamansi Cooler for only ₱45",
    image: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=800&h=400&fit=crop&auto=format",
    accent: "SAVE ₱10",
  },
];

const FAVORITES_DATA = [
  {
    id: 1,
    name: "Chicken Adobo + Rice",
    category: "Meals",
    price: 45,
    orderCount: 14,
    calories: "480 kcal",
    img: "https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 4,
    name: "Pancit Canton Guisado",
    category: "Snacks",
    price: 35,
    orderCount: 9,
    calories: "320 kcal",
    img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=400&h=400&fit=crop&auto=format",
  },
  {
    id: 6,
    name: "Special Arroz Caldo / Lugaw",
    category: "Snacks",
    price: 25,
    orderCount: 6,
    calories: "220 kcal",
    img: "https://images.unsplash.com/photo-1568604004332-f4da0683165f?w=400&h=400&fit=crop&auto=format",
  },
];

export default function HomeScreen({
  userName,
  userRole = "student",
  cartCount,
  activeOrderCount = 1,
  goToCart,
  goTo,
  onAddFavoriteToCart,
}: Props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [addedId, setAddedId] = useState<number | null>(null);

  // Time-aware greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const firstName = userName.split(" ")[0] || "Student";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  function handleQuickOrder(fav: typeof FAVORITES_DATA[0]) {
    onAddFavoriteToCart({
      id: fav.id,
      name: fav.name,
      price: fav.price,
      img: fav.img,
    });
    setAddedId(fav.id);
    setTimeout(() => setAddedId(null), 1200);
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden text-left">
      {/* Top Header with Gradient Background */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #00156E 0%, #0027A8 60%, #0A3CD2 100%)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-md flex items-center justify-center text-xl shadow-inner font-extrabold">
              {userRole === "student" ? "🎒" : "👔"}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                  {greeting}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/20 text-white font-bold">
                  {userRole === "student" ? "Grade 10 · Levistean" : "Faculty"}
                </span>
              </div>
              <h1 className="text-xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                Hello, {firstName}! 👋
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            <button
              onClick={() => goTo("track")}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white relative"
              title="Track live queue"
            >
              <BellIcon size={18} />
              {activeOrderCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber-400 text-slate-950 rounded-full text-[9px] font-black flex items-center justify-center animate-bounce">
                  {activeOrderCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={goToCart}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white relative"
              title="View Cart"
            >
              <ShoppingBagIcon size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-emerald-400 text-slate-950 rounded-full text-[9px] font-black flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Visually Prominent Search Bar */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => goTo("menu")}
            placeholder="Search adobo, sinigang, snacks, drinks..."
            className="w-full pl-9 pr-10 py-2.5 text-xs font-semibold bg-white/95 backdrop-blur-md rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-inner"
          />
          <button
            onClick={() => goTo("menu")}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded-xl bg-blue-100/80 text-blue-900 text-[10px] font-extrabold"
          >
            Filters
          </button>
        </div>
      </div>

      {/* Main Content Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
        {/* Live Digital Queue Status Widget */}
        <div
          onClick={() => goTo("track")}
          className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-3.5 shadow-md flex items-center justify-between cursor-pointer hover:shadow-lg transition-all border border-blue-700/50"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 text-lg flex-shrink-0 animate-live-pulse">
              🔔
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">
                  Live Queue Active
                </span>
                <span className="text-[9px] bg-white/20 px-1 rounded text-white font-mono">CT-924801</span>
              </div>
              <p className="text-xs font-bold text-white mt-0.5">Order #3 in Queue · Preparing</p>
              <p className="text-[10px] text-blue-200">Pickup Counter 2 · Est. 6 mins</p>
            </div>
          </div>
          <div className="text-right flex items-center gap-1 text-xs font-bold text-emerald-300">
            <span>Track</span>
            <ChevronRightIcon size={14} />
          </div>
        </div>

        {/* Canteen Announcements & Daily Specials Carousel */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-slate-800 uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
                📢 Canteen Announcements
              </span>
              <span className="text-[10px] text-slate-400 font-semibold">• Daily Specials</span>
            </div>
            {/* Carousel Dots */}
            <div className="flex gap-1">
              {ANNOUNCEMENTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? "w-5 bg-blue-800" : "w-1.5 bg-slate-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Carousel Slide Card */}
          <div className="relative h-40 rounded-3xl overflow-hidden shadow-md group">
            {ANNOUNCEMENTS.map((item, idx) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  currentSlide === idx ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className="absolute inset-0 p-4 flex flex-col justify-between"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.4) 50%, rgba(0,0,0,0.1) 100%)",
                  }}
                >
                  <div className="flex justify-between items-start">
                    <span
                      className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full text-white shadow-sm"
                      style={{ background: item.badgeBg, fontFamily: "var(--font-display)" }}
                    >
                      {item.badge}
                    </span>
                    <span className="text-[11px] font-black bg-white text-slate-900 px-2 py-0.5 rounded-full shadow font-mono">
                      {item.accent}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="text-white text-sm font-black leading-tight drop-shadow-sm"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-slate-200 text-[11px] mt-0.5 line-clamp-1">{item.subtitle}</p>
                    <button
                      onClick={() => goTo("menu")}
                      className="mt-2 text-[10px] font-bold text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1"
                    >
                      <span>Order Special Now</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Action Navigation Grid */}
        <div>
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-wide mb-2" style={{ fontFamily: "var(--font-display)" }}>
            ⚡ Fast Campus Actions
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Digital Menu", screen: "menu" as NavScreen, icon: "🍽️", color: "#1E40AF", bg: "#EFF6FF", desc: "Browse All" },
              { label: "Reserve Time", screen: "cart" as NavScreen, icon: "📅", color: "#059669", bg: "#ECFDF5", desc: "Recess/Lunch" },
              { label: "Track Queue", screen: "track" as NavScreen, icon: "📦", color: "#D97706", bg: "#FEF3C7", desc: "Live Ticket" },
              { label: "Order History", screen: "history" as NavScreen, icon: "📋", color: "#7C3AED", bg: "#F5F3FF", desc: "Past Orders" },
            ].map((act) => (
              <button
                key={act.label}
                onClick={() => goTo(act.screen)}
                className="p-2.5 rounded-2xl flex flex-col items-center text-center transition-all transform active:scale-95 shadow-sm border border-slate-100 hover:border-slate-200 hover:shadow-md"
                style={{ background: act.bg }}
              >
                <span className="text-2xl mb-1">{act.icon}</span>
                <span className="text-[10px] font-extrabold text-slate-800 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                  {act.label}
                </span>
                <span className="text-[8px] text-slate-500 mt-0.5">{act.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Screen 3 Requirement: Quick-Order Section for "Favorites" (based on previous purchases) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-slate-800 uppercase tracking-wide flex items-center gap-1" style={{ fontFamily: "var(--font-display)" }}>
                <span>❤️ Your Favorites</span>
              </span>
              <span className="text-[10px] text-slate-400 font-semibold">• Frequently Ordered</span>
            </div>
            <button
              onClick={() => goTo("menu")}
              className="text-[11px] font-bold text-blue-700 hover:underline flex items-center gap-0.5"
            >
              <span>Full Menu</span>
              <ChevronRightIcon size={12} />
            </button>
          </div>

          <div className="space-y-2.5">
            {FAVORITES_DATA.map((fav) => (
              <div
                key={fav.id}
                className="bg-white rounded-2xl p-2.5 border border-slate-200/80 shadow-sm flex items-center justify-between gap-3 hover:shadow-md transition-all"
              >
                <img
                  src={fav.img}
                  alt={fav.name}
                  className="w-14 h-14 rounded-xl object-cover flex-shrink-0 shadow-inner"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] px-1.5 py-0.2 rounded font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Ordered {fav.orderCount}×
                    </span>
                    <span className="text-[9px] text-slate-400">{fav.calories}</span>
                  </div>
                  <h4
                    className="text-xs font-extrabold text-slate-900 truncate mt-0.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {fav.name}
                  </h4>
                  <p className="text-xs font-black text-blue-800 font-mono mt-0.5">
                    ₱{fav.price}.00
                  </p>
                </div>

                <button
                  onClick={() => handleQuickOrder(fav)}
                  className={`py-2 px-3 rounded-xl font-bold text-[11px] flex items-center gap-1 transition-all transform active:scale-95 flex-shrink-0 shadow-sm ${
                    addedId === fav.id
                      ? "bg-emerald-600 text-white"
                      : "bg-blue-800 text-white hover:bg-blue-900"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {addedId === fav.id ? (
                    <>
                      <span>✓ Added</span>
                    </>
                  ) : (
                    <>
                      <PlusIcon size={13} />
                      <span>Order</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Canteen Schedule / Notice Card */}
        <div className="bg-slate-100/90 rounded-2xl p-3 border border-slate-200 text-slate-600 text-[10px] space-y-1">
          <div className="flex items-center justify-between font-bold text-slate-700">
            <span>🕒 Canteen Operating Hours</span>
            <span className="text-emerald-700">🟢 OPEN NOW</span>
          </div>
          <p>Morning Recess: 9:30 AM – 10:45 AM | Lunch Rush: 11:30 AM – 1:30 PM</p>
        </div>
      </div>
    </div>
  );
}
