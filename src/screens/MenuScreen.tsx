import React, { useState } from "react";
import { SearchIcon, ShoppingBagIcon, HeartIcon, PlusIcon, CheckIcon, UtensilsIcon } from "../components/Icons";
import type { CartItem } from "../App";

export type MenuItemData = {
  id: number;
  name: string;
  category: "Meals" | "Snacks" | "Drinks" | "Combos";
  desc: string;
  price: number;
  calories: string;
  prepTime: string;
  img: string;
  available: boolean;
  stock: number | null; // null = unlimited (like water)
  isSpecial?: boolean;
};

export const INITIAL_MENU_ITEMS: MenuItemData[] = [
  {
    id: 1,
    name: "Chicken Adobo + Rice",
    category: "Meals",
    desc: "Savory simmered chicken in garlic soy-vinegar glaze with fluffy jasmine rice.",
    price: 45,
    calories: "480 kcal",
    prepTime: "2-3 mins",
    img: "https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 18,
  },
  {
    id: 2,
    name: "Pork Sinigang Meal Set",
    category: "Meals",
    desc: "Tamarind broth with tender pork belly, kangkong, radish, and steamed rice.",
    price: 55,
    calories: "520 kcal",
    prepTime: "3 mins",
    img: "https://images.unsplash.com/photo-1536489885071-87983c3e2859?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 10,
  },
  {
    id: 3,
    name: "Grilled Bangus Combo",
    category: "Meals",
    desc: "Boneless milkfish stuffed with fresh tomatoes and onions, served with salted egg.",
    price: 60,
    calories: "440 kcal",
    prepTime: "4 mins",
    img: "https://images.unsplash.com/photo-1537495988501-f9cd94a78f3e?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 7,
    isSpecial: true,
  },
  {
    id: 4,
    name: "Pancit Canton Guisado",
    category: "Snacks",
    desc: "Wok-fried egg noodles with shredded pork, crisp cabbage, and calamansi citrus.",
    price: 35,
    calories: "320 kcal",
    prepTime: "2 mins",
    img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 15,
  },
  {
    id: 5,
    name: "Batangas Lomi Overload",
    category: "Snacks",
    desc: "Thick savory egg noodle soup topped with pork chicharon, egg, and liver strips.",
    price: 40,
    calories: "390 kcal",
    prepTime: "3 mins",
    img: "https://images.unsplash.com/photo-1631709497146-a239ef373cf1?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 12,
  },
  {
    id: 6,
    name: "Special Arroz Caldo / Lugaw",
    category: "Snacks",
    desc: "Warm ginger chicken rice porridge with toasted garlic flakes and hard-boiled egg.",
    price: 25,
    calories: "220 kcal",
    prepTime: "1 min",
    img: "https://images.unsplash.com/photo-1568604004332-f4da0683165f?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 20,
  },
  {
    id: 7,
    name: "Caramelized Banana Cue",
    category: "Snacks",
    desc: "Deep-fried saba bananas coated with brown caramelized sugar glaze on bamboo stick.",
    price: 15,
    calories: "180 kcal",
    prepTime: "Ready",
    img: "https://images.unsplash.com/photo-1489710020360-66e504159b43?w=500&h=400&fit=crop&auto=format",
    available: false,
    stock: 0,
  },
  {
    id: 8,
    name: "Iced Sago't Gulaman",
    category: "Drinks",
    desc: "Chilled brown sugar nectar drink with chewy tapioca pearls and grass jelly cubes.",
    price: 15,
    calories: "110 kcal",
    prepTime: "Ready",
    img: "https://images.unsplash.com/photo-1556543365-e08680c86612?w=500&h=400&fit=crop&auto=format",
    available: false,
    stock: 0,
  },
  {
    id: 9,
    name: "Purified Bottled Water (500mL)",
    category: "Drinks",
    desc: "Crisp, cold mineral water sealed for campus hydration.",
    price: 12,
    calories: "0 kcal",
    prepTime: "Ready",
    img: "https://images.unsplash.com/photo-1566580688818-98b428a1f214?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: null,
  },
  {
    id: 10,
    name: "Meal + Drink Combo Saver",
    category: "Combos",
    desc: "Choice of Rice Meal + Iced Calamansi Juice at a subsidized student bundle rate.",
    price: 55,
    calories: "580 kcal",
    prepTime: "3 mins",
    img: "https://images.unsplash.com/photo-1625980319455-985e5442c5ae?w=500&h=400&fit=crop&auto=format",
    available: true,
    stock: 8,
  },
];

const CATEGORIES = ["All", "Meals", "Snacks", "Drinks", "Combos"] as const;

type Props = {
  menuItems: MenuItemData[];
  addToCart: (item: Omit<CartItem, "qty">) => void;
  goToCart: () => void;
  cartCount: number;
  cartTotal?: number;
};

export default function MenuScreen({
  menuItems,
  addToCart,
  goToCart,
  cartCount,
  cartTotal = 0,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([1, 4, 6]);
  const [addedItemIds, setAddedItemIds] = useState<Record<number, boolean>>({});

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const availableCount = menuItems.filter((m) => m.available).length;

  function handleAddToCart(item: MenuItemData) {
    if (!item.available) return;
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      img: item.img,
    });
    setAddedItemIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [item.id]: false }));
    }, 1000);
  }

  function toggleFavorite(id: number, e: React.MouseEvent) {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden text-left relative">
      {/* Top Header */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #00156E 0%, #0027A8 100%)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-300/40">
                Fresh Today
              </span>
              <span className="text-xs text-blue-100 font-semibold">GFLMNHS Canteen</span>
            </div>
            <h1 className="text-xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Digital Menu 🍽️
            </h1>
            <p className="text-[11px] text-amber-300 font-semibold mt-0.5">
              {availableCount} items freshly in stock today
            </p>
          </div>

          <button
            onClick={goToCart}
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white relative shadow-sm"
          >
            <ShoppingBagIcon size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-400 text-slate-950 rounded-full text-[10px] font-black flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Search Field */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search meals, snacks, cold drinks, combos..."
            className="w-full pl-9 pr-8 py-2.5 text-xs font-semibold bg-white/95 backdrop-blur-md rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Header (Meals, Snacks, Drinks, Combos) */}
      <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center gap-2 overflow-x-auto flex-shrink-0">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all flex-shrink-0 ${
                isActive
                  ? "bg-blue-800 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {cat === "Meals" && "🍛 "}
              {cat === "Snacks" && "🥪 "}
              {cat === "Drinks" && "🥤 "}
              {cat === "Combos" && "🍱 "}
              {cat === "All" && "✨ "}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Menu Cards Grid */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 pb-20">
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <span className="text-4xl block mb-2">🍽️</span>
            <p className="text-sm font-bold text-slate-600">No menu items found</p>
            <p className="text-xs">Try searching for something else or switch category</p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isFav = favorites.includes(item.id);
            const isJustAdded = addedItemIds[item.id];
            const isLowStock = item.stock !== null && item.stock > 0 && item.stock <= 7;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all overflow-hidden shadow-sm hover:shadow-md flex flex-col ${
                  item.available ? "border-slate-200" : "border-slate-200/60 bg-slate-50/70 opacity-75"
                }`}
              >
                <div className="flex p-3 gap-3">
                  {/* Image container with availability badges */}
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 shadow-inner bg-slate-100">
                    <img
                      src={item.img}
                      alt={item.name}
                      className={`w-full h-full object-cover transition-transform duration-300 hover:scale-105 ${
                        !item.available ? "grayscale" : ""
                      }`}
                    />

                    {/* Availability Badge */}
                    <div className="absolute top-1 left-1">
                      {item.available ? (
                        <span className="bg-emerald-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
                          In Stock
                        </span>
                      ) : (
                        <span className="bg-rose-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
                          Out of Stock
                        </span>
                      )}
                    </div>

                    {/* Mark as Favorite Button */}
                    <button
                      onClick={(e) => toggleFavorite(item.id, e)}
                      className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow text-xs hover:scale-110 active:scale-95 transition-all"
                      title={isFav ? "Remove from Favorites" : "Mark as Favorite"}
                    >
                      <HeartIcon size={13} filled={isFav} color={isFav ? "#EF4444" : "#94A3B8"} />
                    </button>

                    {/* Prep time badge */}
                    <div className="absolute bottom-1 right-1 bg-slate-950/75 backdrop-blur-xs text-white text-[8px] font-semibold px-1.5 py-0.2 rounded font-mono">
                      ⏱ {item.prepTime}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">
                          {item.category}
                        </span>
                        {item.stock !== null && item.available && (
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                              isLowStock
                                ? "bg-amber-100 text-amber-800 animate-pulse"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {item.stock} left
                          </span>
                        )}
                      </div>

                      <h3
                        className="text-xs font-black text-slate-900 mt-1 leading-snug truncate"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5 leading-tight">
                        {item.desc}
                      </p>
                    </div>

                    {/* Price and Add Button */}
                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-100">
                      <div className="flex items-baseline gap-1">
                        <span className="text-sm font-black text-blue-800 font-mono">
                          ₱{item.price}.00
                        </span>
                        <span className="text-[9px] text-slate-400">{item.calories}</span>
                      </div>

                      <button
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.available}
                        className={`py-1.5 px-3 rounded-xl text-xs font-extrabold transition-all transform active:scale-95 flex items-center gap-1 shadow-sm ${
                          !item.available
                            ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                            : isJustAdded
                            ? "bg-emerald-600 text-white"
                            : "bg-blue-800 text-white hover:bg-blue-900"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {isJustAdded ? (
                          <>
                            <CheckIcon size={12} />
                            <span>Added</span>
                          </>
                        ) : !item.available ? (
                          <span>Sold Out</span>
                        ) : (
                          <>
                            <PlusIcon size={12} />
                            <span>Add to Order</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Bottom Cart Bar */}
      {cartCount > 0 && (
        <div className="absolute bottom-3 left-4 right-4 z-20">
          <div
            onClick={goToCart}
            className="bg-blue-900 text-white p-3 rounded-2xl shadow-xl border border-blue-700/60 flex items-center justify-between cursor-pointer hover:bg-blue-950 transition-all transform active:scale-[0.98]"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-xs shadow-sm">
                {cartCount}
              </div>
              <div>
                <p className="text-xs font-extrabold" style={{ fontFamily: "var(--font-display)" }}>
                  View Cart & Select Pickup Time
                </p>
                <p className="text-[10px] text-blue-200">Scheduled recess / lunch slot ready</p>
              </div>
            </div>
            <div className="text-right flex items-center gap-1.5">
              <span className="text-sm font-mono font-black text-emerald-300">
                ₱{cartTotal}.00
              </span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-xl font-bold">Checkout →</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
