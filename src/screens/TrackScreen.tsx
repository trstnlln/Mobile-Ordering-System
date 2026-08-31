import React, { useState, useEffect } from "react";
import { CheckIcon, ClockIcon, BellIcon, ArrowLeftIcon, QRIcon, SparklesIcon } from "../components/Icons";

export type OrderQueueStatus = "Pending" | "Preparing" | "Ready for Pickup" | "Claimed";

type Props = {
  orderCode?: string;
  itemsSummary?: string;
  totalPrice?: number;
  pickupTime?: string;
  designatedCounter?: string;
  onViewTicket?: () => void;
  onBackToHome?: () => void;
};

const QUEUE_STATES: {
  key: OrderQueueStatus;
  title: string;
  subtitle: string;
  badge: string;
  icon: string;
  color: string;
  bgLight: string;
}[] = [
  {
    key: "Pending",
    title: "1. Order Received (Pending)",
    subtitle: "Your order is queued in the canteen kitchen system",
    badge: "Queued",
    icon: "📋",
    color: "#D97706",
    bgLight: "#FEF3C7",
  },
  {
    key: "Preparing",
    title: "2. Canteen Staff Preparing",
    subtitle: "Chef is cooking & packaging your meal fresh",
    badge: "In Kitchen",
    icon: "👨‍🍳",
    color: "#2563EB",
    bgLight: "#EFF6FF",
  },
  {
    key: "Ready for Pickup",
    title: "3. Ready for Pickup! 🔔",
    subtitle: "Proceed to counter with your digital QR ticket",
    badge: "Ready Now",
    icon: "🎉",
    color: "#10B981",
    bgLight: "#ECFDF5",
  },
  {
    key: "Claimed",
    title: "4. Claimed & Completed",
    subtitle: "Order picked up. Enjoy your meal!",
    badge: "Completed",
    icon: "✅",
    color: "#475569",
    bgLight: "#F1F5F9",
  },
];

export default function TrackScreen({
  orderCode = "CT-924801",
  itemsSummary = "Chicken Adobo + Rice, Pancit Canton Guisado",
  totalPrice = 80,
  pickupTime = "12:15 PM (Main Lunch Rush)",
  designatedCounter = "Counter 2 (Express Station)",
  onViewTicket,
  onBackToHome,
}: Props) {
  const [currentStatus, setCurrentStatus] = useState<OrderQueueStatus>("Preparing");
  const [isUpdating, setIsUpdating] = useState(false);
  const [queuePosition, setQueuePosition] = useState(3);
  const [estimatedMinutes, setEstimatedMinutes] = useState(6);

  const statusIndex = QUEUE_STATES.findIndex((s) => s.key === currentStatus);
  const activeStateMeta = QUEUE_STATES[statusIndex];

  function advanceToNextStatus() {
    setIsUpdating(true);
    setTimeout(() => {
      if (currentStatus === "Pending") {
        setCurrentStatus("Preparing");
        setQueuePosition(2);
        setEstimatedMinutes(4);
      } else if (currentStatus === "Preparing") {
        setCurrentStatus("Ready for Pickup");
        setQueuePosition(0);
        setEstimatedMinutes(0);
      } else if (currentStatus === "Ready for Pickup") {
        setCurrentStatus("Claimed");
      } else {
        setCurrentStatus("Pending");
        setQueuePosition(4);
        setEstimatedMinutes(8);
      }
      setIsUpdating(false);
    }, 600);
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden text-left">
      {/* Top Header */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #0F2942 0%, #1E40AF 100%)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBackToHome && (
              <button
                onClick={onBackToHome}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white"
              >
                <ArrowLeftIcon size={18} />
              </button>
            )}
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Live Counter
                </span>
                <span className="text-xs text-blue-200">Queue Tracker</span>
              </div>
              <h1 className="text-xl font-black" style={{ fontFamily: "var(--font-display)" }}>
                Order Status Tracker 📦
              </h1>
            </div>
          </div>

          {onViewTicket && (
            <button
              onClick={onViewTicket}
              className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-extrabold flex items-center gap-1 border border-white/20 transition-all active:scale-95"
            >
              <QRIcon size={14} />
              <span>Ticket QR</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Active Order Card Header */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                Active Order ID
              </span>
              <p
                className="text-2xl font-black text-blue-900 tracking-wider font-mono mt-0.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {orderCode}
              </p>
            </div>
            <span
              className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1 shadow-xs"
              style={{
                background: activeStateMeta.bgLight,
                color: activeStateMeta.color,
                fontFamily: "var(--font-display)",
              }}
            >
              <span className="text-sm">{activeStateMeta.icon}</span>
              <span>{activeStateMeta.badge}</span>
            </span>
          </div>

          {/* Real-time Queue Banner */}
          {currentStatus !== "Claimed" ? (
            <div
              className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                currentStatus === "Ready for Pickup"
                  ? "bg-emerald-50 border-emerald-300 text-emerald-950 animate-live-pulse"
                  : currentStatus === "Preparing"
                  ? "bg-blue-50 border-blue-200 text-blue-950"
                  : "bg-amber-50 border-amber-200 text-amber-950"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-xs"
                  style={{ background: activeStateMeta.bgLight }}
                >
                  {currentStatus === "Ready for Pickup" ? "🔔" : "⏳"}
                </div>
                <div>
                  <p className="text-xs font-black" style={{ fontFamily: "var(--font-display)" }}>
                    {currentStatus === "Ready for Pickup"
                      ? "READY FOR PICKUP AT COUNTER!"
                      : `Queue Position: #${queuePosition} in line`}
                  </p>
                  <p className="text-[11px] opacity-85">
                    {currentStatus === "Ready for Pickup"
                      ? "Please present your QR ticket at the counter now."
                      : `Estimated wait: ~${estimatedMinutes} mins remaining`}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-2">
              <span className="text-lg">✅</span>
              <span>This order has been picked up & claimed successfully.</span>
            </div>
          )}

          {/* Core Timeline: Pending -> Preparing -> Ready for Pickup */}
          <div className="pt-2">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wide mb-3" style={{ fontFamily: "var(--font-display)" }}>
              Digital Queue Progress Timeline
            </h3>

            <div className="space-y-4 relative pl-2">
              {QUEUE_STATES.slice(0, 3).map((step, idx) => {
                const isPassed = statusIndex > idx;
                const isCurrent = statusIndex === idx;
                const isFuture = statusIndex < idx;

                return (
                  <div key={step.key} className="flex items-start gap-3 relative">
                    {/* Vertical Connector Line */}
                    {idx < 2 && (
                      <div
                        className={`absolute left-3.5 top-7 w-0.5 h-10 transition-colors duration-500 ${
                          statusIndex > idx ? "bg-emerald-500" : "bg-slate-200"
                        }`}
                      />
                    )}

                    {/* Step Icon Node */}
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 transition-all z-10 ${
                        isPassed
                          ? "bg-emerald-600 text-white shadow-sm"
                          : isCurrent
                          ? "bg-blue-800 text-white ring-4 ring-blue-100 shadow-md"
                          : "bg-slate-100 text-slate-400 border border-slate-200"
                      }`}
                    >
                      {isPassed ? <CheckIcon size={14} /> : idx + 1}
                    </div>

                    {/* Step Details */}
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center justify-between">
                        <h4
                          className={`text-xs font-black ${
                            isCurrent
                              ? "text-blue-900 font-bold"
                              : isPassed
                              ? "text-emerald-800"
                              : "text-slate-400"
                          }`}
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {step.title}
                        </h4>
                        {isCurrent && (
                          <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-blue-100 text-blue-900 animate-pulse">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                      <p className={`text-[10px] ${isFuture ? "text-slate-400" : "text-slate-600"}`}>
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details & Counter Info */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <span className="text-[9px] text-slate-400 uppercase font-bold block">Pickup Station</span>
              <p className="font-extrabold text-blue-900 text-xs mt-0.5">{designatedCounter}</p>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <span className="text-[9px] text-slate-400 uppercase font-bold block">Target Schedule</span>
              <p className="font-extrabold text-slate-800 text-xs mt-0.5">{pickupTime}</p>
            </div>
          </div>
        </div>

        {/* Order Summary Dropdown/Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-800 uppercase tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
              Order Contents
            </span>
            <span className="text-xs font-mono font-black text-blue-800">₱{totalPrice}.00 Total</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed font-medium bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            {itemsSummary}
          </p>
        </div>

        {/* Interactive Step Simulator for Evaluation */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-4 shadow-lg space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <SparklesIcon size={14} color="#34D399" />
              <span className="text-[11px] font-black text-emerald-400 uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
                Interactive Queue Simulator
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Test Queue States</span>
          </div>
          <p className="text-[10px] text-slate-300">
            Tap the button below to cycle order states live between:{" "}
            <strong>Pending $\rightarrow$ Preparing $\rightarrow$ Ready for Pickup $\rightarrow$ Claimed</strong>.
          </p>
          <button
            onClick={advanceToNextStatus}
            disabled={isUpdating}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-xs transition-all flex items-center justify-center gap-2 shadow-md"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>{isUpdating ? "Updating Queue..." : "⏭ Simulate Next Queue State"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
