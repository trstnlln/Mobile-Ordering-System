import React, { useState } from "react";
import { ClockIcon, CalendarIcon, WalletIcon, PlusIcon, MinusIcon, ArrowLeftIcon, ShieldCheckIcon, CheckCircleIcon } from "../components/Icons";
import type { CartItem } from "../App";

type Props = {
  cart: CartItem[];
  updateQty: (id: number, delta: number) => void;
  onOrderPlaced: (orderCode: string, timeSlot: string, isAdvance: boolean, day: string) => void;
  onBackToMenu: () => void;
};

const TIME_SLOTS = [
  { time: "10:30 AM", period: "Morning Recess", bell: "Bell 1 · 10:30–10:50 AM", popular: true },
  { time: "12:15 PM", period: "Main Lunch Rush", bell: "Bell 2 · 12:00–1:00 PM", popular: true },
  { time: "1:00 PM", period: "Late Lunch Slot", bell: "Bell 3 · 1:00–1:30 PM", popular: false },
  { time: "2:30 PM", period: "Afternoon Merienda", bell: "Bell 4 · 2:30–3:00 PM", popular: false },
  { time: "4:15 PM", period: "After-Class Dismissal", bell: "Bell 5 · 4:00–5:00 PM", popular: false },
];

const ADVANCE_DAYS = [
  { day: "Today", date: "Aug 30", note: "Immediate order" },
  { day: "Tomorrow", date: "Aug 31", note: "Recommended for hot meals" },
  { day: "Monday", date: "Sep 02", note: "Next school week" },
  { day: "Tuesday", date: "Sep 03", note: "Pre-order special" },
];

export default function CartScreen({
  cart,
  updateQty,
  onOrderPlaced,
  onBackToMenu,
}: Props) {
  const [selectedTimeSlotIndex, setSelectedTimeSlotIndex] = useState(1); // Default to 12:15 PM Lunch
  const [isAdvanceReservation, setIsAdvanceReservation] = useState(false);
  const [selectedAdvanceDay, setSelectedAdvanceDay] = useState("Tomorrow");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"rfid" | "gcash" | "cash">("rfid");

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const studentDiscount = isAdvanceReservation ? 5 : 0; // ₱5 advance discount reward
  const serviceFee = 0; // Free campus convenience
  const total = Math.max(0, subtotal - studentDiscount + serviceFee);

  function handleCheckout() {
    if (cart.length === 0) return;
    const randomCode = "CT-" + Math.floor(100000 + Math.random() * 900000);
    onOrderPlaced(
      randomCode,
      TIME_SLOTS[selectedTimeSlotIndex].time + " (" + TIME_SLOTS[selectedTimeSlotIndex].period + ")",
      isAdvanceReservation,
      isAdvanceReservation ? selectedAdvanceDay : "Today"
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden text-left">
      {/* Top Header */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #0F2942 0%, #1E40AF 100%)" }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMenu}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white"
          >
            <ArrowLeftIcon size={18} />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Order Review
              </span>
              <span className="text-xs text-blue-200">Pickup Scheduling</span>
            </div>
            <h1 className="text-xl font-black" style={{ fontFamily: "var(--font-display)" }}>
              Cart & Checkout 🛒
            </h1>
          </div>
        </div>
      </div>

      {/* Main Scroll Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4">
        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 shadow-sm mt-4">
            <span className="text-5xl block mb-3">🍱</span>
            <h2 className="text-base font-extrabold text-slate-800 mb-1" style={{ fontFamily: "var(--font-display)" }}>
              Your Canteen Cart is Empty
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Add rice meals, hot snacks, or cold drinks from the digital menu.
            </p>
            <button
              onClick={onBackToMenu}
              className="py-2.5 px-6 rounded-2xl bg-blue-800 text-white text-xs font-extrabold shadow-md hover:bg-blue-900 transition-all"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Browse Digital Menu →
            </button>
          </div>
        ) : (
          <>
            {/* Added Items List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-black text-slate-800 uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
                  Order Items ({cart.reduce((s, c) => s + c.qty, 0)})
                </span>
                <button onClick={onBackToMenu} className="text-[11px] font-bold text-blue-700 hover:underline">
                  + Add More
                </button>
              </div>

              <div className="space-y-2">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-sm flex items-center justify-between gap-3"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0 shadow-inner"
                    />

                    <div className="flex-1 min-w-0">
                      <h4
                        className="text-xs font-extrabold text-slate-900 truncate"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {item.name}
                      </h4>
                      <p className="text-xs font-black text-blue-800 font-mono mt-0.5">
                        ₱{item.price * item.qty}.00
                      </p>
                      <p className="text-[10px] text-slate-400">₱{item.price} each</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl flex-shrink-0">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-6 h-6 rounded-lg bg-white text-slate-700 shadow-xs flex items-center justify-center text-xs font-black hover:bg-slate-50 active:scale-95 transition-all"
                      >
                        <MinusIcon size={12} />
                      </button>
                      <span className="w-5 text-center text-xs font-black font-mono text-slate-800">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-6 h-6 rounded-lg bg-blue-800 text-white shadow-xs flex items-center justify-center text-xs font-black hover:bg-blue-900 active:scale-95 transition-all"
                      >
                        <PlusIcon size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Screen 5 Critical Feature: Pickup Time Selection (Advanced Reservation & Scheduled Pick-Up) */}
            <div className="bg-white rounded-2xl p-4 border-2 border-blue-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center text-xs font-black">
                    ⏰
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-slate-900" style={{ fontFamily: "var(--font-display)" }}>
                      Pickup Time Selection
                    </h3>
                    <p className="text-[10px] text-slate-500">Scheduled for bell periods</p>
                  </div>
                </div>

                {/* Checkbox for "Mark as Advance Reservation" */}
                <label className="flex items-center gap-1.5 cursor-pointer select-none bg-blue-50 px-2.5 py-1 rounded-xl border border-blue-200 hover:bg-blue-100 transition-all">
                  <input
                    type="checkbox"
                    checked={isAdvanceReservation}
                    onChange={(e) => setIsAdvanceReservation(e.target.checked)}
                    className="w-3.5 h-3.5 text-blue-600 rounded focus:ring-blue-500 accent-blue-700 cursor-pointer"
                  />
                  <span className="text-[10px] font-extrabold text-blue-900" style={{ fontFamily: "var(--font-display)" }}>
                    Advance Reservation
                  </span>
                </label>
              </div>

              {/* Advance Day Selection (if checked) */}
              {isAdvanceReservation && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                      <CalendarIcon size={12} /> Select Advance Date
                    </span>
                    <span className="text-[9px] font-bold bg-emerald-200/80 text-emerald-900 px-1.5 py-0.2 rounded">
                      ₱5 Pre-Order Discount Applied
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    {ADVANCE_DAYS.map((d) => (
                      <button
                        key={d.day}
                        type="button"
                        onClick={() => setSelectedAdvanceDay(d.day)}
                        className={`py-1.5 px-1 rounded-lg text-center transition-all ${
                          selectedAdvanceDay === d.day
                            ? "bg-emerald-700 text-white font-bold shadow-sm"
                            : "bg-white text-slate-700 border border-emerald-200 hover:bg-emerald-100/50"
                        }`}
                      >
                        <p className="text-[10px] font-extrabold leading-tight">{d.day}</p>
                        <p className="text-[8px] opacity-80">{d.date}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Time Slots Radio / Picker Widget */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                  Select Specific Meal Period Time:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {TIME_SLOTS.map((slot, idx) => {
                    const isSelected = selectedTimeSlotIndex === idx;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTimeSlotIndex(idx)}
                        className={`p-2.5 rounded-xl text-left border transition-all relative ${
                          isSelected
                            ? "border-blue-700 bg-blue-50/90 shadow-sm"
                            : "border-slate-200 bg-slate-50 hover:bg-white text-slate-700"
                        }`}
                      >
                        {slot.popular && (
                          <span className="absolute top-1 right-1 text-[8px] font-black uppercase px-1 py-0.2 rounded bg-amber-200 text-amber-900">
                            Rush
                          </span>
                        )}
                        <p
                          className={`text-xs font-black leading-tight ${
                            isSelected ? "text-blue-900" : "text-slate-800"
                          }`}
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {slot.time}
                        </p>
                        <p className="text-[10px] font-bold text-slate-600 truncate">{slot.period}</p>
                        <p className="text-[8px] text-slate-400 mt-0.5">{slot.bell}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Counter Priority Pick-Up Note */}
              <div className="flex items-center gap-2 p-2 bg-blue-50/70 rounded-xl text-[10px] text-blue-900 border border-blue-100">
                <span>📍</span>
                <span>
                  Designated Station: <strong>Counter 2 (Express Food Claim Station)</strong>
                </span>
              </div>
            </div>

            {/* Special Instructions Input */}
            <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1">
                Special Dietary Notes (Optional)
              </label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Less gravy, separate sauce, extra utensil pack..."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white text-slate-800"
              />
            </div>

            {/* Payment Method Selector */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-slate-900" style={{ fontFamily: "var(--font-display)" }}>
                  Payment Method
                </h3>
                <span className="text-[10px] text-emerald-600 font-bold">Contactless</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: "rfid" as const, label: "School RFID", balance: "Bal: ₱350", icon: "🪪" },
                  { id: "gcash" as const, label: "GCash / Maya", balance: "E-Wallet", icon: "📱" },
                  { id: "cash" as const, label: "Counter Cash", balance: "Pay on Pick", icon: "💵" },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-2 rounded-xl text-center border transition-all ${
                      paymentMethod === pm.id
                        ? "border-blue-700 bg-blue-50 text-blue-900 shadow-xs"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-white"
                    }`}
                  >
                    <span className="text-base block mb-0.5">{pm.icon}</span>
                    <p className="text-[10px] font-black leading-tight">{pm.label}</p>
                    <p className="text-[8px] opacity-75">{pm.balance}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Itemized Order Summary */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
                Payment Summary
              </h3>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-mono font-bold text-slate-800">₱{subtotal}.00</span>
                </div>
                {isAdvanceReservation && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Advance Pre-Order Incentive</span>
                    <span className="font-mono font-bold">-₱{studentDiscount}.00</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Campus Convenience Fee</span>
                  <span className="text-emerald-600 font-bold">FREE (₱0.00)</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-xs font-black text-slate-900">Total Payable Amount</span>
                  <span className="text-lg font-black text-blue-800 font-mono">
                    ₱{total}.00
                  </span>
                </div>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={handleCheckout}
              className="w-full py-4 rounded-2xl text-white font-black text-sm shadow-xl shadow-blue-800/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mb-4"
              style={{
                background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
                fontFamily: "var(--font-display)",
              }}
            >
              <span>Place Order & Get Queue Ticket</span>
              <span>(₱{total}.00)</span>
              <span>→</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
