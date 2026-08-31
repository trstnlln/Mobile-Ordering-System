import React, { useState } from "react";
import { UserIcon, ShieldCheckIcon, BellIcon, ChevronRightIcon, ArrowLeftIcon, SparklesIcon, CheckIcon } from "../components/Icons";

const FAVORITES = [
  { id: 1, name: "Chicken Adobo + Rice", price: 45, orders: 12, img: "https://images.unsplash.com/photo-1570275239925-4af0aa93a0dc?w=400&h=400&fit=crop&auto=format" },
  { id: 4, name: "Pancit Canton Guisado", price: 35, orders: 8, img: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=400&h=400&fit=crop&auto=format" },
  { id: 6, name: "Special Arroz Caldo / Lugaw", price: 25, orders: 5, img: "https://images.unsplash.com/photo-1568604004332-f4da0683165f?w=400&h=400&fit=crop&auto=format" },
];

const STATS = [
  { label: "Total Orders", value: "38", icon: "📦" },
  { label: "This Month", value: "₱890", icon: "💰" },
  { label: "Saved Time", value: "4.5 hrs", icon: "⚡" },
];

type Props = {
  userName: string;
  userRole: "student" | "personnel" | "admin";
  schoolId: string;
  onSwitchRole: (role: "student" | "personnel" | "admin") => void;
  onOpenAdmin?: () => void;
  onLogout?: () => void;
  goTo?: (screen: string) => void;
  onAddFavoriteToCart?: (item: { id: number; name: string; price: number; img: string }) => void;
};

export default function ProfileScreen({
  userName = "Maria Santos Andres",
  userRole = "student",
  schoolId = "2024-09-1847",
  onSwitchRole,
  onOpenAdmin,
  onLogout,
  goTo,
  onAddFavoriteToCart,
}: Props) {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [addedId, setAddedId] = useState<number | null>(null);

  const initials = userName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  function submitFeedback() {
    if (!rating || !feedback.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRating(5);
      setFeedback("");
    }, 2500);
  }

  function handleReorder(f: typeof FAVORITES[0]) {
    if (onAddFavoriteToCart) {
      onAddFavoriteToCart({
        id: f.id,
        name: f.name,
        price: f.price,
        img: f.img,
      });
      setAddedId(f.id);
      setTimeout(() => setAddedId(null), 1200);
    }
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-y-auto pb-6 text-left">
      {/* Profile Hero Header */}
      <div
        className="px-5 pt-4 pb-6 text-white relative shadow-md"
        style={{
          background:
            userRole === "admin"
              ? "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)"
              : "linear-gradient(135deg, #0F2942 0%, #1E40AF 60%, #2563EB 100%)",
        }}
      >
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-black flex-shrink-0 shadow-lg border-2 border-white/30 bg-white/20 backdrop-blur-md"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {initials || "ST"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 uppercase tracking-wide">
                {userRole === "student" ? "🎒 Student" : userRole === "personnel" ? "👔 Faculty / Staff" : "⚡ Admin Staff"}
              </span>
            </div>
            <h1
              className="text-lg font-black text-white truncate"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {userName}
            </h1>
            <p className="text-blue-200 text-xs font-mono">ID: {schoolId}</p>
            <p className="text-blue-200/80 text-[11px]">
              {userRole === "student"
                ? "Grade 10 — Section Rizal"
                : userRole === "personnel"
                ? "Senior High Faculty (Science Dept)"
                : "Canteen Operations & Inventory Unit"}
            </p>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-3 gap-2">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-2.5 text-center bg-white/10 backdrop-blur-md border border-white/15 shadow-sm"
            >
              <p className="text-lg mb-0.5">{s.icon}</p>
              <p
                className="text-white font-black text-sm"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.value}
              </p>
              <p className="text-blue-200 text-[10px] leading-tight mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Body */}
      <div className="px-4 py-4 space-y-4">
        {/* Role Quick Switcher */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <p
              className="text-xs font-black uppercase tracking-wider text-slate-600"
              style={{ fontFamily: "var(--font-display)" }}
            >
              🔄 Switch Account / Role
            </p>
            <span className="text-[10px] text-slate-400 font-semibold">Instant Preview</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
            {(
              [
                { key: "student", label: "Student", icon: "🎒" },
                { key: "personnel", label: "Faculty", icon: "👔" },
                { key: "admin", label: "Admin", icon: "⚡" },
              ] as const
            ).map((r) => (
              <button
                key={r.key}
                onClick={() => onSwitchRole(r.key)}
                className={`py-2 px-1 rounded-lg text-xs font-bold transition-all flex flex-col items-center gap-0.5 ${
                  userRole === r.key
                    ? "bg-blue-800 text-white shadow-xs"
                    : "text-slate-600 hover:bg-white"
                }`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="text-sm">{r.icon}</span>
                <span className="text-[11px]">{r.label}</span>
              </button>
            ))}
          </div>

          {userRole === "admin" && onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="w-full mt-3 py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-sm"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span>⚡ Open Canteen Kitchen Console & POS</span>
              <span>→</span>
            </button>
          )}
        </div>

        {/* Notifications Toggle */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p
            className="text-xs font-black uppercase tracking-wider text-slate-600 mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            🔔 Notification Preferences
          </p>
          {[
            { label: "Order Queued & Kitchen Progress", sub: "Get real-time live prep notifications", on: true },
            { label: "Ready for Pick-up Alerts", sub: "Loud bell when food is ready at counter", on: true },
            { label: "Daily Recess Specials & Promos", sub: "Updates on chef specials and discounts", on: false },
          ].map((item) => (
            <NotifToggle key={item.label} {...item} />
          ))}
        </div>

        {/* Favorites / Quick Reorder */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p
              className="text-xs font-black uppercase tracking-wider text-slate-600"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ❤️ Favorites / Frequent Orders
            </p>
            {goTo && (
              <button
                onClick={() => goTo("menu")}
                className="text-[11px] font-bold text-blue-700 hover:underline flex items-center gap-0.5"
              >
                <span>Menu</span>
                <ChevronRightIcon size={12} />
              </button>
            )}
          </div>
          <div className="flex flex-col gap-2.5">
            {FAVORITES.map((f) => (
              <div
                key={f.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={f.img}
                    alt={f.name}
                    className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <p
                      className="text-xs font-extrabold text-slate-900 truncate"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {f.name}
                    </p>
                    <p className="text-[10px] text-slate-500 font-medium">
                      Ordered {f.orders}× · <span className="font-bold text-blue-800">₱{f.price}.00</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleReorder(f)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex-shrink-0 transition-all ${
                    addedId === f.id
                      ? "bg-emerald-600 text-white"
                      : "bg-blue-800 text-white hover:bg-blue-900"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {addedId === f.id ? "✓ Added" : "+ Order"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback & Rating */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <p
            className="text-xs font-black uppercase tracking-wider text-slate-600 mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ⭐ Canteen Service Rating & Feedback
          </p>
          <p className="text-[11px] text-slate-500 mb-2">
            Help San Isidro NHS Canteen Staff improve meal quality & speed
          </p>
          <div className="flex gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="text-2xl transition-all hover:scale-110"
                style={{
                  opacity: star <= rating ? 1 : 0.25,
                  transform: star <= rating ? "scale(1.1)" : "scale(1)",
                }}
              >
                ⭐
              </button>
            ))}
          </div>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tell us about the food taste, temperature, or pickup speed..."
            rows={2}
            className="w-full px-3.5 py-2.5 rounded-xl text-xs outline-none resize-none mb-2.5 bg-slate-50 border border-slate-200 text-slate-800 focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all font-['Poppins']"
          />
          <button
            onClick={submitFeedback}
            className={`w-full py-2.5 rounded-xl text-xs font-extrabold text-white transition-all shadow-sm ${
              submitted ? "bg-emerald-600" : "bg-blue-800 hover:bg-blue-900"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            {submitted ? "✅ Thank You! Feedback Submitted" : "Submit Canteen Feedback"}
          </button>
        </div>

        {/* Sign Out Button */}
        {onLogout && (
          <button
            onClick={onLogout}
            className="w-full py-3 rounded-2xl bg-red-50 text-red-700 border border-red-200 text-xs font-extrabold hover:bg-red-100 transition-all flex items-center justify-center gap-1.5 shadow-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>Log Out of Session</span>
          </button>
        )}
      </div>
    </div>
  );
}

function NotifToggle({ label, sub, on }: { label: string; sub: string; on: boolean }) {
  const [enabled, setEnabled] = useState(on);
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0">
      <div className="pr-2">
        <p className="text-xs font-bold text-slate-800" style={{ fontFamily: "var(--font-display)" }}>
          {label}
        </p>
        <p className="text-[10px] text-slate-400">{sub}</p>
      </div>
      <button
        type="button"
        onClick={() => setEnabled(!enabled)}
        className="w-10 h-5 rounded-full relative transition-all flex-shrink-0 cursor-pointer"
        style={{ background: enabled ? "var(--color-brand)" : "var(--color-border)" }}
      >
        <span
          className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-xs transition-all"
          style={{ left: enabled ? "calc(100% - 18px)" : "2px" }}
        />
      </button>
    </div>
  );
}
