import React, { useState } from "react";
import { ArrowLeftIcon, ShoppingBagIcon, RefreshIcon, HeartIcon, PlusIcon, ChevronRightIcon, CheckIcon } from "../components/Icons";
import type { CartItem } from "../App";

type PastOrder = {
  code: string;
  date: string;
  time: string;
  status: "Claimed" | "Cancelled";
  items: { id: number; name: string; price: number; qty: number; img: string }[];
  total: number;
  period: string;
};

const PAST_ORDERS_DATA: PastOrder[] = [
  {
    code: "CT-924801",
    date: "Today, Aug 30",
    time: "12:15 PM",
    period: "Main Lunch Rush",
    status: "Claimed",
    items: [
      { id: 1, name: "Chicken Adobo + Rice", price: 45, qty: 1, img: "https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=200&h=200&fit=crop&auto=format" },
      { id: 4, name: "Pancit Canton Guisado", price: 35, qty: 1, img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=200&h=200&fit=crop&auto=format" },
    ],
    total: 80,
  },
  {
    code: "CT-847291",
    date: "Aug 29, 2026",
    time: "10:30 AM",
    period: "Morning Recess",
    status: "Claimed",
    items: [
      { id: 6, name: "Special Arroz Caldo / Lugaw", price: 25, qty: 1, img: "https://images.unsplash.com/photo-1568604004332-f4da0683165f?w=200&h=200&fit=crop&auto=format" },
      { id: 9, name: "Purified Bottled Water (500mL)", price: 12, qty: 1, img: "https://images.unsplash.com/photo-1566580688818-98b428a1f214?w=200&h=200&fit=crop&auto=format" },
    ],
    total: 37,
  },
  {
    code: "CT-612034",
    date: "Aug 28, 2026",
    time: "12:00 PM",
    period: "Main Lunch Rush",
    status: "Claimed",
    items: [
      { id: 2, name: "Pork Sinigang Meal Set", price: 55, qty: 1, img: "https://images.unsplash.com/photo-1536489885071-87983c3e2859?w=200&h=200&fit=crop&auto=format" },
    ],
    total: 55,
  },
  {
    code: "CT-503847",
    date: "Aug 27, 2026",
    time: "2:30 PM",
    period: "Afternoon Merienda",
    status: "Claimed",
    items: [
      { id: 4, name: "Pancit Canton Guisado", price: 35, qty: 1, img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=200&h=200&fit=crop&auto=format" },
      { id: 10, name: "Meal + Drink Combo Saver", price: 55, qty: 1, img: "https://images.unsplash.com/photo-1625980319455-985e5442c5ae?w=200&h=200&fit=crop&auto=format" },
    ],
    total: 90,
  },
];

const FAVORITES_LIST = [
  {
    id: 1,
    name: "Chicken Adobo + Rice",
    category: "Meals",
    price: 45,
    orderCount: 14,
    calories: "480 kcal",
    img: "https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=300&h=300&fit=crop&auto=format",
    desc: "Classics chicken adobo with steamed rice.",
  },
  {
    id: 4,
    name: "Pancit Canton Guisado",
    category: "Snacks",
    price: 35,
    orderCount: 9,
    calories: "320 kcal",
    img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=300&h=300&fit=crop&auto=format",
    desc: "Stir-fried savory egg noodles with veggies.",
  },
  {
    id: 6,
    name: "Special Arroz Caldo / Lugaw",
    category: "Snacks",
    price: 25,
    orderCount: 6,
    calories: "220 kcal",
    img: "https://images.unsplash.com/photo-1568604004332-f4da0683165f?w=300&h=300&fit=crop&auto=format",
    desc: "Warm comforting ginger rice porridge.",
  },
  {
    id: 10,
    name: "Meal + Drink Combo Saver",
    category: "Combos",
    price: 55,
    orderCount: 4,
    calories: "580 kcal",
    img: "https://images.unsplash.com/photo-1625980319455-985e5442c5ae?w=300&h=300&fit=crop&auto=format",
    desc: "Student value meal with cold beverage.",
  },
];

type Props = {
  onReorderAll: (items: { id: number; name: string; price: number; qty: number; img: string }[]) => void;
  onAddSingleItem: (item: Omit<CartItem, "qty">) => void;
  goToCart: () => void;
};

export default function HistoryScreen({ onReorderAll, onAddSingleItem, goToCart }: Props) {
  const [activeTab, setActiveTab] = useState<"history" | "favorites">("history");
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>("CT-924801");
  const [reorderedId, setReorderedId] = useState<string | null>(null);
  const [filterQuery, setFilterQuery] = useState("");

  function handleReorder(order: PastOrder) {
    onReorderAll(order.items);
    setReorderedId(order.code);
    setTimeout(() => {
      setReorderedId(null);
      goToCart();
    }, 800);
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden text-left">
      {/* Top Header */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #0F2942 0%, #1E40AF 100%)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Past Orders
              </span>
              <span className="text-xs text-blue-200">Reorders & Favorites</span>
            </div>
            <h1 className="text-xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Order History & Favorites 📋
            </h1>
          </div>

          <button
            onClick={goToCart}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white"
          >
            <ShoppingBagIcon size={18} />
          </button>
        </div>

        {/* Dual Tab Switcher: Order History vs Favorites */}
        <div className="bg-white/10 backdrop-blur-md p-1 rounded-2xl border border-white/20 grid grid-cols-2 gap-1 shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "history"
                ? "bg-white text-blue-900 shadow-md"
                : "text-blue-100 hover:text-white"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>📋 Past Orders ({PAST_ORDERS_DATA.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("favorites")}
            className={`py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "favorites"
                ? "bg-white text-blue-900 shadow-md"
                : "text-blue-100 hover:text-white"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>❤️ Favorites ({FAVORITES_LIST.length})</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3">
        {activeTab === "history" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Filterable Previous Receipts
              </span>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                1-Tap Reorder Ready
              </span>
            </div>

            {PAST_ORDERS_DATA.map((order) => {
              const isExpanded = expandedOrderId === order.code;
              const isReordering = reorderedId === order.code;

              return (
                <div
                  key={order.code}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-all hover:shadow-md"
                >
                  {/* Order Card Header */}
                  <div
                    onClick={() => setExpandedOrderId(isExpanded ? null : order.code)}
                    className="p-3.5 flex items-center justify-between cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-base font-bold flex-shrink-0">
                        ✅
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="text-xs font-black font-mono text-slate-900"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {order.code}
                          </span>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700">
                            {order.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5">
                          {order.date} · {order.time} ({order.period})
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-black text-blue-900 font-mono">₱{order.total}.00</p>
                      <span className="text-[10px] text-blue-700 font-bold">
                        {isExpanded ? "Hide Details ▲" : "View Items ▼"}
                      </span>
                    </div>
                  </div>

                  {/* Expandable Order Breakdown */}
                  {isExpanded && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-100 bg-slate-50/50 space-y-3">
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <img
                                src={item.img}
                                alt={item.name}
                                className="w-8 h-8 rounded-lg object-cover shadow-xs"
                              />
                              <div>
                                <p className="text-[11px] font-extrabold text-slate-800 leading-tight">
                                  {item.name}
                                </p>
                                <p className="text-[9px] text-slate-400">Qty: {item.qty} × ₱{item.price}</p>
                              </div>
                            </div>
                            <span className="text-xs font-mono font-bold text-slate-700">
                              ₱{item.price * item.qty}.00
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Screen 8 Core Feature: 1-Tap "Reorder All Items" Button */}
                      <button
                        onClick={() => handleReorder(order)}
                        disabled={isReordering}
                        className={`w-full py-2.5 rounded-xl font-extrabold text-xs shadow-md transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                          isReordering
                            ? "bg-emerald-600 text-white"
                            : "bg-blue-800 hover:bg-blue-900 text-white"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {isReordering ? (
                          <>
                            <CheckIcon size={14} />
                            <span>Added to Cart! Redirecting...</span>
                          </>
                        ) : (
                          <>
                            <RefreshIcon size={14} />
                            <span>🔄 Reorder All Items (₱{order.total}.00)</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Screen 8 Core Feature: Dedicated "Favorites" Tab */}
        {activeTab === "favorites" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Frequently Ordered Items
              </span>
              <span className="text-[10px] text-slate-400">Tap + to add instantly</span>
            </div>

            <div className="space-y-2.5">
              {FAVORITES_LIST.map((fav) => (
                <div
                  key={fav.id}
                  className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm flex items-center justify-between gap-3 hover:shadow-md transition-all"
                >
                  <img
                    src={fav.img}
                    alt={fav.name}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0 shadow-inner"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-0.5">
                        ❤️ Ordered {fav.orderCount}×
                      </span>
                      <span className="text-[9px] text-slate-400">{fav.calories}</span>
                    </div>

                    <h4
                      className="text-xs font-black text-slate-900 truncate"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {fav.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 line-clamp-1">{fav.desc}</p>
                    <p className="text-xs font-black text-blue-800 font-mono mt-0.5">
                      ₱{fav.price}.00
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      onAddSingleItem({ id: fav.id, name: fav.name, price: fav.price, img: fav.img });
                      goToCart();
                    }}
                    className="py-2 px-3 rounded-xl bg-blue-800 hover:bg-blue-900 text-white font-extrabold text-xs shadow-sm flex items-center gap-1 transition-all transform active:scale-95 flex-shrink-0"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    <PlusIcon size={12} />
                    <span>Quick Order</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
