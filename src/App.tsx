import React, { useState } from "react";
import SplashScreen from "./screens/SplashScreen";
import SignUpScreen from "./screens/SignUpScreen";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import MenuScreen, { INITIAL_MENU_ITEMS, MenuItemData } from "./screens/MenuScreen";
import CartScreen from "./screens/CartScreen";
import TrackScreen from "./screens/TrackScreen";
import ConfirmationScreen from "./screens/ConfirmationScreen";
import HistoryScreen from "./screens/HistoryScreen";
import AdminDashboard from "./screens/AdminDashboard";
import InventoryScreen from "./screens/InventoryScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ReservationScreen from "./screens/ReservationScreen";
import { LogoIcon, ShoppingBagIcon, BellIcon, UserIcon, ArrowLeftIcon, SparklesIcon } from "./components/Icons";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  qty: number;
  img: string;
};

export type NavScreen = "home" | "menu" | "cart" | "track" | "history" | "profile" | "admin" | "inventory" | "reservation";
export type AppScreenId = "splash" | "signup" | "login" | "confirmation" | NavScreen;

export default function App() {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<AppScreenId>("home");

  // User Profile State
  const [userName, setUserName] = useState("Maria Santos Andres");
  const [userRole, setUserRole] = useState<"student" | "personnel" | "admin">("student");
  const [schoolId, setSchoolId] = useState("2024-09-1847");

  // Menu & Live Inventory State (Synced across Menu, Admin, and Inventory)
  const [menuItems, setMenuItems] = useState<MenuItemData[]>(INITIAL_MENU_ITEMS);

  // Cart State (Synced across Home, Menu, Cart, History, and Profile)
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 1,
      name: "Chicken Adobo + Rice",
      price: 45,
      qty: 1,
      img: "https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=400&h=400&fit=crop&auto=format",
    },
    {
      id: 4,
      name: "Pancit Canton Guisado",
      price: 35,
      qty: 1,
      img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=400&h=400&fit=crop&auto=format",
    },
  ]);

  // Active Order State (Synced across Cart, Track, Confirmation, and Admin)
  const [activeOrderCode, setActiveOrderCode] = useState("CT-924801");
  const [activePickupTime, setActivePickupTime] = useState("12:15 PM (Main Lunch Rush)");
  const [activeItemsSummary, setActiveItemsSummary] = useState("Chicken Adobo + Rice, Pancit Canton Guisado");
  const [activeTotalPrice, setActiveTotalPrice] = useState(80);
  const [isAdvanceReservation, setIsAdvanceReservation] = useState(false);
  const [advanceDay, setAdvanceDay] = useState("Today");

  // Cart helper functions
  function addToCart(item: Omit<CartItem, "qty">) {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function updateCartQty(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }

  function handleReorderAll(items: { id: number; name: string; price: number; qty: number; img: string }[]) {
    const newCartItems: CartItem[] = items.map((it) => ({
      id: it.id,
      name: it.name,
      price: it.price,
      qty: it.qty,
      img: it.img,
    }));
    setCart(newCartItems);
  }

  function handleOrderPlaced(code: string, timeSlot: string, isAdv: boolean, day: string) {
    const summary = cart.map((c) => `${c.name} (x${c.qty})`).join(", ");
    const total = cart.reduce((acc, c) => acc + c.price * c.qty, 0);
    setActiveOrderCode(code);
    setActivePickupTime(timeSlot);
    setActiveItemsSummary(summary || "Campus Meal Package");
    setActiveTotalPrice(total || 80);
    setIsAdvanceReservation(isAdv);
    setAdvanceDay(day);
    setCart([]);
    setCurrentScreen("confirmation");
  }

  // Inventory Stock Toggle (Syncs directly with Menu)
  function handleToggleStock(id: number) {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              available: !item.available,
              stock: !item.available ? 12 : 0,
            }
          : item
      )
    );
  }

  function handleUpdateStockCount(id: number, delta: number) {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id && item.stock !== null
          ? { ...item, stock: Math.max(0, item.stock + delta) }
          : item
      )
    );
  }

  function handleSwitchRole(newRole: "student" | "personnel" | "admin") {
    setUserRole(newRole);
    if (newRole === "student") {
      setUserName("Maria Santos Andres");
      setSchoolId("2024-09-1847");
    } else if (newRole === "personnel") {
      setUserName("Prof. Roberto Cruz");
      setSchoolId("FAC-2024-089");
    } else {
      setUserName("Canteen Admin Unit");
      setSchoolId("ADMIN-CANTEEN-01");
    }
  }

  const totalCartCount = cart.reduce((s, c) => s + c.qty, 0);
  const totalCartPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);

  // Bottom Navigation Destinations
  const BOTTOM_NAV_ITEMS: { key: NavScreen; label: string; icon: string }[] = [
    { key: "home", label: "Home", icon: "🏠" },
    { key: "menu", label: "Menu", icon: "🍽️" },
    { key: "cart", label: "Cart", icon: "🛒" },
    { key: "track", label: "Queue", icon: "📦" },
    { key: "history", label: "History", icon: "📋" },
    { key: userRole === "admin" ? "admin" : "profile", label: userRole === "admin" ? "Admin" : "Profile", icon: userRole === "admin" ? "⚡" : "👤" },
  ];

  // Screens that display the bottom navigation bar
  const isTabScreen = ["home", "menu", "cart", "track", "history", "profile", "admin"].includes(currentScreen);
  // Hide top header on splash/signup/login for clean onboarding, and show on in-app flows
  const showTopHeader = !["splash", "signup", "login"].includes(currentScreen);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-start text-slate-900 font-['Poppins'] select-none">
      {/* Centered Mobile Web App Container */}
      <div className="w-full max-w-[480px] min-h-screen bg-slate-50 shadow-2xl flex flex-col relative overflow-x-hidden border-x border-slate-800/40">
        
        {/* Persistent Top Mobile Header Bar */}
        {showTopHeader && (
          <header className="sticky top-0 z-40 bg-gradient-to-r from-[#00156E] via-[#00249C] to-[#001E85] text-white border-b border-blue-900/60 px-4 py-2.5 flex items-center justify-between shadow-md">
            {/* Branding & Logo */}
            <button
              onClick={() => setCurrentScreen("home")}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full p-0.5 shadow-md flex items-center justify-center group-hover:scale-105 transition-transform bg-white/10 border border-amber-300/40">
                <LogoIcon size={34} />
              </div>
              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <span
                    className="font-black text-white text-sm tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    CAN-TECH
                  </span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded-full font-black bg-amber-400/20 text-amber-300 border border-amber-300/40 uppercase tracking-wide">
                    {userRole === "admin" ? "Admin" : "GFLMNHS"}
                  </span>
                </div>
                <p className="text-[9.5px] text-blue-100/85 font-semibold leading-tight mt-0.5 truncate max-w-[190px]">
                  Gov. Feliciano Leviste Memorial NHS
                </p>
              </div>
            </button>

            {/* Top Quick Actions (User Avatar, Live Queue Bell, Cart) */}
            <div className="flex items-center gap-1.5">
              {/* User Avatar Pill */}
              <button
                onClick={() => setCurrentScreen("profile")}
                className={`flex items-center gap-1.5 px-2 py-1 rounded-xl text-xs font-bold transition-all ${
                  currentScreen === "profile"
                    ? "bg-amber-400 text-slate-950 font-black shadow-xs"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                }`}
                title="User Profile & Settings"
              >
                <span>{userRole === "student" ? "🎒" : userRole === "personnel" ? "👔" : "⚡"}</span>
                <span className="text-[11px] font-semibold hidden xs:inline max-w-[70px] truncate">
                  {userName.split(" ")[0]}
                </span>
              </button>

              {/* Live Queue Tracker Bell */}
              <button
                onClick={() => setCurrentScreen("track")}
                className={`w-8 h-8 rounded-xl transition-all flex items-center justify-center relative ${
                  currentScreen === "track"
                    ? "bg-amber-400 text-slate-950 shadow-xs"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                }`}
                title="Track Live Queue"
              >
                <BellIcon size={16} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-slate-950 rounded-full text-[9px] font-black flex items-center justify-center shadow-xs animate-pulse">
                  1
                </span>
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setCurrentScreen("cart")}
                className={`w-8 h-8 rounded-xl transition-all flex items-center justify-center relative ${
                  currentScreen === "cart"
                    ? "bg-amber-400 text-slate-950 shadow-xs"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                }`}
                title="View Cart"
              >
                <ShoppingBagIcon size={16} />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-slate-950 rounded-full text-[9px] font-black flex items-center justify-center shadow-xs">
                    {totalCartCount}
                  </span>
                )}
              </button>
            </div>
          </header>
        )}

        {/* Main Application Viewport */}
        <main className="flex-1 flex flex-col relative overflow-y-auto">
          {/* Splash / Welcome Screen */}
          {currentScreen === "splash" && (
            <SplashScreen
              onLogin={() => setCurrentScreen("login")}
              onSignUp={() => setCurrentScreen("signup")}
            />
          )}

          {/* Sign-Up Screen */}
          {currentScreen === "signup" && (
            <SignUpScreen
              onBack={() => setCurrentScreen("splash")}
              onComplete={(name, role, sid) => {
                setUserName(name);
                setUserRole(role);
                setSchoolId(sid);
                setCurrentScreen("home");
              }}
            />
          )}

          {/* Login Screen */}
          {currentScreen === "login" && (
            <LoginScreen
              onBack={() => setCurrentScreen("splash")}
              onLogin={(role) => {
                handleSwitchRole(role);
                if (role === "admin") {
                  setCurrentScreen("admin");
                } else {
                  setCurrentScreen("home");
                }
              }}
            />
          )}

          {/* Home Screen */}
          {currentScreen === "home" && (
            <HomeScreen
              userName={userName}
              userRole={userRole === "admin" ? "personnel" : userRole}
              cartCount={totalCartCount}
              activeOrderCount={1}
              goToCart={() => setCurrentScreen("cart")}
              goTo={(scr) => setCurrentScreen(scr as AppScreenId)}
              onAddFavoriteToCart={addToCart}
            />
          )}

          {/* Menu Screen */}
          {currentScreen === "menu" && (
            <MenuScreen
              menuItems={menuItems}
              addToCart={addToCart}
              goToCart={() => setCurrentScreen("cart")}
              cartCount={totalCartCount}
              cartTotal={totalCartPrice}
            />
          )}

          {/* Cart & Checkout Screen */}
          {currentScreen === "cart" && (
            <CartScreen
              cart={cart}
              updateQty={updateCartQty}
              onOrderPlaced={handleOrderPlaced}
              onBackToMenu={() => setCurrentScreen("menu")}
            />
          )}

          {/* Digital Queue Track Screen */}
          {currentScreen === "track" && (
            <TrackScreen
              orderCode={activeOrderCode}
              itemsSummary={activeItemsSummary}
              totalPrice={activeTotalPrice}
              pickupTime={activePickupTime}
              onViewTicket={() => setCurrentScreen("confirmation")}
              onBackToHome={() => setCurrentScreen("home")}
            />
          )}

          {/* Order Confirmation & QR Ticket Screen */}
          {currentScreen === "confirmation" && (
            <ConfirmationScreen
              orderCode={activeOrderCode}
              pickupTime={activePickupTime}
              itemsSummary={activeItemsSummary}
              totalPrice={activeTotalPrice}
              onTrack={() => setCurrentScreen("track")}
              onHome={() => setCurrentScreen("home")}
            />
          )}

          {/* Order History Screen */}
          {currentScreen === "history" && (
            <HistoryScreen
              onReorderAll={handleReorderAll}
              onAddSingleItem={addToCart}
              goToCart={() => setCurrentScreen("cart")}
            />
          )}

          {/* User Profile Screen */}
          {currentScreen === "profile" && (
            <ProfileScreen
              userName={userName}
              userRole={userRole}
              schoolId={schoolId}
              onSwitchRole={handleSwitchRole}
              onOpenAdmin={() => setCurrentScreen("admin")}
              onLogout={() => setCurrentScreen("splash")}
              goTo={(scr) => setCurrentScreen(scr as AppScreenId)}
              onAddFavoriteToCart={addToCart}
            />
          )}

          {/* Advance Reservation Screen */}
          {currentScreen === "reservation" && (
            <ReservationScreen onBack={() => setCurrentScreen("home")} />
          )}

          {/* Canteen Staff Admin Dashboard */}
          {currentScreen === "admin" && (
            <AdminDashboard
              onLogout={() => setCurrentScreen("splash")}
              onOpenInventory={() => setCurrentScreen("inventory")}
            />
          )}

          {/* Canteen Inventory Management Screen */}
          {currentScreen === "inventory" && (
            <InventoryScreen
              menuItems={menuItems}
              onToggleStock={handleToggleStock}
              onUpdateStockCount={handleUpdateStockCount}
              onBackToAdmin={() => setCurrentScreen("admin")}
            />
          )}
        </main>

        {/* Fixed Mobile Bottom Navigation Bar */}
        {isTabScreen && (
          <nav className="sticky bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 flex-shrink-0 flex items-center shadow-lg px-2 py-1 safe-area-pb">
            {BOTTOM_NAV_ITEMS.map((item) => {
              const isActive = currentScreen === item.key;
              const isCart = item.key === "cart";
              const isTrack = item.key === "track";
              const showBadge = isCart && totalCartCount > 0;

              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentScreen(item.key as AppScreenId)}
                  className={`flex-1 flex flex-col items-center justify-center py-1 transition-all relative ${
                    isActive ? "text-blue-800 font-bold" : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {isActive && (
                    <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-blue-800 shadow-sm" />
                  )}
                  <span className="text-lg relative leading-tight">
                    {item.icon}
                    {showBadge && (
                      <span className="absolute -top-1 -right-2.5 w-4 h-4 bg-emerald-500 text-white rounded-full text-[9px] font-black flex items-center justify-center shadow-xs">
                        {totalCartCount}
                      </span>
                    )}
                    {isTrack && !showBadge && (
                      <span className="absolute -top-0.5 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse ring-2 ring-white" />
                    )}
                  </span>
                  <span
                    className="text-[10px] mt-0.5 tracking-tight font-extrabold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
