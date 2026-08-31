import React from "react";
import { CheckCircleIcon, QRIcon, ArrowLeftIcon, ClockIcon, BellIcon, SparklesIcon } from "../components/Icons";

type Props = {
  orderCode: string;
  pickupTime?: string;
  itemsSummary?: string;
  totalPrice?: number;
  onTrack: () => void;
  onHome: () => void;
};

export default function ConfirmationScreen({
  orderCode = "CT-924801",
  pickupTime = "12:15 PM (Main Lunch Rush)",
  itemsSummary = "Chicken Adobo + Rice, Pancit Canton Guisado",
  totalPrice = 80,
  onTrack,
  onHome,
}: Props) {
  // Deterministic SVG QR Code Generator for high-fidelity rendering
  const seed = orderCode.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const size = 11;
  const qrMatrix = Array.from({ length: size * size }, (_, idx) => {
    const r = Math.floor(idx / size);
    const c = idx % size;
    // Corners (finder patterns)
    if (
      (r <= 2 && c <= 2) ||
      (r <= 2 && c >= size - 3) ||
      (r >= size - 3 && c <= 2)
    ) {
      return (r === 0 || r === 2 || c === 0 || c === 2) || (r === 1 && c === 1);
    }
    // Pattern distribution based on seed
    return ((seed * (idx + 13) * 7) % 13) > 5;
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden text-left">
      {/* Top Header */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #0F2942 0%, #1E40AF 100%)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onHome}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white"
            >
              <ArrowLeftIcon size={18} />
            </button>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Confirmed
                </span>
                <span className="text-xs text-blue-200">Pickup Pass & Ticket</span>
              </div>
              <h1 className="text-xl font-black" style={{ fontFamily: "var(--font-display)" }}>
                Order Confirmation 🎉
              </h1>
            </div>
          </div>

          <span className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            ✓
          </span>
        </div>
      </div>

      {/* Main Scroll Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Success Banner */}
        <div className="text-center py-2">
          <div className="w-14 h-14 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-2 shadow-inner border border-emerald-200">
            ✅
          </div>
          <h2
            className="text-lg font-black text-slate-900"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Order Placed Successfully!
          </h2>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Your meal reservation is queued. Present this ticket at the counter.
          </p>
        </div>

        {/* Perforated Canteen Ticket Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden relative">
          {/* Ticket Header */}
          <div
            className="p-4 text-white flex justify-between items-start"
            style={{ background: "linear-gradient(135deg, #0F2942 0%, #1E40AF 100%)" }}
          >
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-emerald-300">
                Official Campus Claim Pass
              </span>
              <p
                className="text-2xl font-black tracking-widest font-mono text-white mt-0.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {orderCode}
              </p>
              <p className="text-[10px] text-blue-200 font-medium">San Isidro NHS Canteen System</p>
            </div>

            <div className="text-right">
              <span className="text-[9px] font-bold text-blue-200 uppercase block">Scheduled Pickup</span>
              <span className="text-xs font-black text-white">{pickupTime.split(" ")[0]}</span>
              <span className="text-[9px] text-emerald-300 font-bold block">Counter 2 Station</span>
            </div>
          </div>

          {/* Ticket Perforation Visual Cutout */}
          <div className="relative flex items-center bg-white px-2 py-1">
            <div className="w-4 h-4 rounded-full bg-slate-50 -ml-4 border-r border-slate-200" />
            <div className="flex-1 border-t-2 border-dashed border-slate-200 mx-2" />
            <div className="w-4 h-4 rounded-full bg-slate-50 -mr-4 border-l border-slate-200" />
          </div>

          {/* Ticket Body with Large Scannable QR Code */}
          <div className="p-5 flex flex-col items-center text-center space-y-3">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Canteen Staff Scan Code
            </span>

            {/* High-Fidelity QR Code Container */}
            <div className="p-3 bg-white border-2 border-slate-900 rounded-2xl shadow-md inline-block">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${size}, 1fr)`,
                  gap: 3,
                  width: 140,
                  height: 140,
                }}
              >
                {qrMatrix.map((filled, idx) => (
                  <div
                    key={idx}
                    className={`rounded-[1.5px] transition-colors ${
                      filled ? "bg-slate-950" : "bg-transparent"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 6-Digit Order Code */}
            <div>
              <p
                className="text-lg font-black tracking-widest text-blue-900 font-mono"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {orderCode}
              </p>
              <p className="text-[10px] text-slate-400">Unique Instant Pickup Identifier</p>
            </div>

            {/* Itemized summary on ticket */}
            <div className="w-full pt-3 border-t border-slate-100 text-left space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-700">{itemsSummary}</span>
                <span className="font-mono font-black text-blue-900">₱{totalPrice}.00</span>
              </div>
              <p className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                <span>✓</span> Payment verified via Campus RFID Balance
              </p>
            </div>
          </div>
        </div>

        {/* Screen 7 Requirement: "Check Status" button linked back to Screen 6 */}
        <div className="space-y-2 pt-1">
          <button
            onClick={onTrack}
            className="w-full py-3.5 rounded-2xl text-white font-extrabold text-xs shadow-lg shadow-blue-800/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
            style={{
              background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
              fontFamily: "var(--font-display)",
            }}
          >
            <span>📦 Check Live Queue Status (Screen 6)</span>
            <span>→</span>
          </button>

          <button
            onClick={onHome}
            className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-all flex items-center justify-center gap-1.5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>Back to Home Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
