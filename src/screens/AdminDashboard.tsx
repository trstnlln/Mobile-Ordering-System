import React, { useState } from "react";
import { SearchIcon, BellIcon, ClockIcon, CheckIcon, SparklesIcon, ShieldCheckIcon, UserIcon, ArrowLeftIcon, ChevronRightIcon } from "../components/Icons";

export type AdminOrder = {
  id: string;
  studentName: string;
  gradeSection: string;
  items: string;
  total: number;
  timeSlot: string;
  orderTime: string;
  status: "Pending" | "Preparing" | "Ready for Pickup" | "Claimed";
  counter: string;
};

const INITIAL_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: "CT-924801",
    studentName: "Maria Andres",
    gradeSection: "Grade 10-Rizal",
    items: "Chicken Adobo + Rice, Pancit Canton Guisado",
    total: 80,
    timeSlot: "12:15 PM (Lunch Rush)",
    orderTime: "11:48 AM",
    status: "Preparing",
    counter: "Counter 2",
  },
  {
    id: "CT-924802",
    studentName: "Jose Rizal Reyes",
    gradeSection: "Grade 9-Aguinaldo",
    items: "Pork Sinigang Meal Set, Purified Water",
    total: 67,
    timeSlot: "12:15 PM (Lunch Rush)",
    orderTime: "11:50 AM",
    status: "Pending",
    counter: "Counter 1",
  },
  {
    id: "CT-924803",
    studentName: "Ana Marie Dela Cruz",
    gradeSection: "Grade 11-STEM A",
    items: "Grilled Bangus Combo",
    total: 60,
    timeSlot: "12:00 PM (Lunch Rush)",
    orderTime: "11:42 AM",
    status: "Ready for Pickup",
    counter: "Counter 2",
  },
  {
    id: "CT-924804",
    studentName: "Carlos Santos",
    gradeSection: "Faculty (Science Dept)",
    items: "Batangas Lomi Overload x2, Lugaw",
    total: 105,
    timeSlot: "12:30 PM (Lunch)",
    orderTime: "11:52 AM",
    status: "Pending",
    counter: "Counter 3",
  },
  {
    id: "CT-924805",
    studentName: "Lea Morales",
    gradeSection: "Grade 12-ABM B",
    items: "Meal + Drink Combo Saver",
    total: 55,
    timeSlot: "10:30 AM (Recess)",
    orderTime: "10:15 AM",
    status: "Claimed",
    counter: "Counter 2",
  },
];

type Props = {
  onLogout: () => void;
  onOpenInventory: () => void;
};

export default function AdminDashboard({ onLogout, onOpenInventory }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [orders, setOrders] = useState<AdminOrder[]>(INITIAL_ADMIN_ORDERS);
  const [filterStatus, setFilterStatus] = useState<string>("All");

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const preparingCount = orders.filter((o) => o.status === "Preparing").length;
  const readyCount = orders.filter((o) => o.status === "Ready for Pickup").length;
  const lowStockCount = 3; // Urgent items < 8 left

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.gradeSection.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "All" || o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  function handleAdvanceStatus(orderId: string) {
    const seq: AdminOrder["status"][] = ["Pending", "Preparing", "Ready for Pickup", "Claimed"];
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const currIdx = seq.indexOf(o.status);
        const nextStatus = currIdx < seq.length - 1 ? seq[currIdx + 1] : o.status;
        return { ...o, status: nextStatus };
      })
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 select-none overflow-hidden text-left">
      {/* Top Header - Staff Console */}
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative border-b border-slate-800"
        style={{ background: "linear-gradient(135deg, #0B1329 0%, #1E293B 100%)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-black text-lg shadow-inner">
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Staff Console
                </span>
                <span className="text-xs text-slate-400">Operations Unit</span>
              </div>
              <h1 className="text-lg font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                Canteen Admin Overview
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={onOpenInventory}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs flex items-center gap-1 shadow-md transition-all active:scale-95"
            >
              <span>Screen 10 (Inventory)</span>
              <span>→</span>
            </button>
            <button
              onClick={onLogout}
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
            >
              Exit
            </button>
          </div>
        </div>

        {/* Screen 9 Key Metrics Display */}
        <div className="grid grid-cols-3 gap-2">
          {/* Total Pending */}
          <div className="bg-amber-950/40 border border-amber-500/40 rounded-2xl p-2.5 flex flex-col items-center text-center shadow-inner">
            <span className="text-lg mb-0.5">⏳</span>
            <span className="text-xl font-black font-mono text-amber-300" style={{ fontFamily: "var(--font-display)" }}>
              {pendingCount}
            </span>
            <span className="text-[10px] font-bold text-amber-200 uppercase tracking-tight">
              Pending Orders
            </span>
          </div>

          {/* Orders Ready for Pickup */}
          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-2.5 flex flex-col items-center text-center shadow-inner">
            <span className="text-lg mb-0.5">🔔</span>
            <span className="text-xl font-black font-mono text-emerald-300" style={{ fontFamily: "var(--font-display)" }}>
              {readyCount}
            </span>
            <span className="text-[10px] font-bold text-emerald-200 uppercase tracking-tight">
              Ready for Pickup
            </span>
          </div>

          {/* Urgent Items Stock Status */}
          <div
            onClick={onOpenInventory}
            className="bg-rose-950/40 border border-rose-500/40 rounded-2xl p-2.5 flex flex-col items-center text-center shadow-inner cursor-pointer hover:bg-rose-900/40 transition-colors"
          >
            <span className="text-lg mb-0.5">🚨</span>
            <span className="text-xl font-black font-mono text-rose-300" style={{ fontFamily: "var(--font-display)" }}>
              {lowStockCount}
            </span>
            <span className="text-[10px] font-bold text-rose-200 uppercase tracking-tight">
              Urgent Low Stock
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3.5 bg-slate-950">
        {/* Search Bar for Active Orders by ID or Student Name */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search active orders by ID (e.g. CT-924801) or Student Name..."
            className="w-full pl-9 pr-4 py-2.5 text-xs font-semibold bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {["All", "Pending", "Preparing", "Ready for Pickup", "Claimed"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all flex-shrink-0 ${
                filterStatus === st
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-900 text-slate-400 hover:bg-slate-800"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Live Active Orders Queue Cards */}
        <div className="space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <span className="text-3xl block mb-2">📋</span>
              <p className="text-xs font-bold">No active orders matching search.</p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const isPending = order.status === "Pending";
              const isPreparing = order.status === "Preparing";
              const isReady = order.status === "Ready for Pickup";
              const isClaimed = order.status === "Claimed";

              return (
                <div
                  key={order.id}
                  className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 shadow-md space-y-3 hover:border-slate-700 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="text-sm font-black font-mono text-white tracking-wider"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {order.id}
                        </span>
                        <span className="text-[10px] font-bold text-blue-400 bg-blue-950/70 px-2 py-0.5 rounded-full border border-blue-800/50">
                          {order.counter}
                        </span>
                      </div>
                      <h4 className="text-xs font-extrabold text-slate-200 mt-0.5">
                        {order.studentName}{" "}
                        <span className="text-[10px] font-normal text-slate-400">
                          ({order.gradeSection})
                        </span>
                      </h4>
                      <p className="text-[10px] text-slate-400">
                        Target: {order.timeSlot} · Placed {order.orderTime}
                      </p>
                    </div>

                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full border flex items-center gap-1 ${
                        isPending
                          ? "bg-amber-950/60 text-amber-300 border-amber-700/50"
                          : isPreparing
                          ? "bg-blue-950/60 text-blue-300 border-blue-700/50"
                          : isReady
                          ? "bg-emerald-950/60 text-emerald-300 border-emerald-700/50 animate-pulse"
                          : "bg-slate-800 text-slate-400 border-slate-700"
                      }`}
                    >
                      <span>
                        {isPending ? "⏳" : isPreparing ? "👨‍🍳" : isReady ? "🔔" : "✅"}
                      </span>
                      <span>{order.status}</span>
                    </span>
                  </div>

                  {/* Order item details */}
                  <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800/80 text-xs text-slate-300 flex justify-between items-center">
                    <span className="font-medium truncate max-w-[200px]">{order.items}</span>
                    <span className="font-mono font-black text-emerald-400">₱{order.total}.00</span>
                  </div>

                  {/* 1-Click Status Advancement */}
                  {order.status !== "Claimed" && (
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-slate-400 font-mono">
                        Workflow Action:
                      </span>
                      <button
                        onClick={() => handleAdvanceStatus(order.id)}
                        className={`py-1.5 px-3 rounded-xl text-xs font-black transition-all transform active:scale-95 flex items-center gap-1 shadow ${
                          isPending
                            ? "bg-blue-600 hover:bg-blue-500 text-white"
                            : isPreparing
                            ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                            : "bg-purple-600 hover:bg-purple-500 text-white"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        <span>
                          {isPending
                            ? "▶ Mark as Preparing"
                            : isPreparing
                            ? "🔔 Mark Ready for Pickup"
                            : "✓ Complete & Claim"}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
