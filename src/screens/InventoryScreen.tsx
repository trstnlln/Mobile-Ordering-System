import React, { useState } from "react";
import { SearchIcon, ArrowLeftIcon, PlusIcon, MinusIcon, CheckIcon, AlertCircleIcon } from "../components/Icons";
import type { MenuItemData } from "./MenuScreen";

type Props = {
  menuItems: MenuItemData[];
  onToggleStock: (id: number) => void;
  onUpdateStockCount: (id: number, delta: number) => void;
  onBackToAdmin: () => void;
};

export default function InventoryScreen({
  menuItems,
  onToggleStock,
  onUpdateStockCount,
  onBackToAdmin,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const inStockCount = menuItems.filter((i) => i.available).length;
  const outOfStockCount = menuItems.filter((i) => !i.available).length;
  const lowStockCount = menuItems.filter((i) => i.available && i.stock !== null && i.stock <= 7).length;

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 select-none overflow-hidden text-left">
      {/* Top Header */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative border-b border-slate-800"
        style={{ background: "linear-gradient(135deg, #0B1329 0%, #1E293B 100%)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToAdmin}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all flex items-center justify-center text-white"
            >
              <ArrowLeftIcon size={18} />
            </button>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Real-time Stock
                </span>
                <span className="text-xs text-slate-400">Inventory Control</span>
              </div>
              <h1 className="text-lg font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                Inventory & Stock Management 📦
              </h1>
            </div>
          </div>

          <button
            onClick={onBackToAdmin}
            className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
          >
            ← Admin Overview
          </button>
        </div>

        {/* Stock Status Pill Summary */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-2 text-center">
            <span className="text-base font-mono font-black text-emerald-400 block">{inStockCount}</span>
            <span className="text-[9px] font-bold text-emerald-300 uppercase">In Stock Active</span>
          </div>

          <div className="bg-rose-950/40 border border-rose-500/40 rounded-xl p-2 text-center">
            <span className="text-base font-mono font-black text-rose-400 block">{outOfStockCount}</span>
            <span className="text-[9px] font-bold text-rose-300 uppercase">Out of Stock</span>
          </div>

          <div className="bg-amber-950/40 border border-amber-500/40 rounded-xl p-2 text-center">
            <span className="text-base font-mono font-black text-amber-400 block">{lowStockCount}</span>
            <span className="text-[9px] font-bold text-amber-300 uppercase">Low Supply (&lt;8)</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3.5 bg-slate-950">
        {/* Search Input */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items by dish name or category..."
            className="w-full pl-9 pr-4 py-2.5 text-xs font-semibold bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {["All", "Meals", "Snacks", "Drinks", "Combos"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all flex-shrink-0 ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-900 text-slate-400 hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Menu Items List */}
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isLowStock = item.stock !== null && item.stock > 0 && item.stock <= 7;

            return (
              <div
                key={item.id}
                className={`bg-slate-900 rounded-2xl p-3.5 border transition-all shadow-md ${
                  item.available ? "border-slate-800" : "border-rose-950/60 bg-slate-900/60"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.img}
                      alt={item.name}
                      className={`w-12 h-12 rounded-xl object-cover shadow-inner flex-shrink-0 ${
                        !item.available ? "grayscale opacity-60" : ""
                      }`}
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 uppercase">
                          {item.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-300">
                          ₱{item.price}.00
                        </span>
                      </div>
                      <h4
                        className="text-xs font-black text-white mt-0.5"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.name}
                      </h4>
                    </div>
                  </div>

                  {/* Screen 10 Core Feature: Simple Toggle Switch for In Stock / Out of Stock */}
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <button
                      onClick={() => onToggleStock(item.id)}
                      className={`w-14 h-7 rounded-full p-1 transition-all duration-300 relative shadow-inner cursor-pointer ${
                        item.available ? "bg-emerald-600" : "bg-slate-700"
                      }`}
                      title={item.available ? "Toggle to Out of Stock" : "Toggle to In Stock"}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 flex items-center justify-center text-[10px] ${
                          item.available ? "translate-x-7 text-emerald-700 font-bold" : "translate-x-0 text-slate-400"
                        }`}
                      >
                        {item.available ? "✓" : "✕"}
                      </div>
                    </button>
                    <span
                      className={`text-[9px] font-black uppercase tracking-wider ${
                        item.available ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {item.available ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                </div>

                {/* Screen 10 Core Feature: Stock Count Adjuster controls */}
                {item.available && (
                  <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-slate-400 font-medium">Stock Count Limit:</span>
                      {isLowStock && (
                        <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-amber-950 text-amber-300 border border-amber-800/60 animate-pulse">
                          Low Alert
                        </span>
                      )}
                    </div>

                    {item.stock !== null ? (
                      <div className="flex items-center gap-2 bg-slate-950 px-2 py-1 rounded-xl border border-slate-800">
                        <button
                          onClick={() => onUpdateStockCount(item.id, -1)}
                          className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center text-xs font-bold active:scale-95 transition-all"
                        >
                          <MinusIcon size={12} />
                        </button>
                        <span className="w-12 text-center text-xs font-mono font-black text-emerald-400">
                          {item.stock} left
                        </span>
                        <button
                          onClick={() => onUpdateStockCount(item.id, 1)}
                          className="w-6 h-6 rounded-lg bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center text-xs font-bold active:scale-95 transition-all"
                        >
                          <PlusIcon size={12} />
                        </button>
                      </div>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400 italic">
                        Unlimited Stock (Continuous Supply)
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
