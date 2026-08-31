import React, { useState } from "react";
import { ArrowLeftIcon, ShieldCheckIcon, UserIcon, CheckIcon } from "../components/Icons";

type Props = {
  onBack: () => void;
  onLogin: (role: "student" | "personnel" | "admin") => void;
};

export default function LoginScreen({ onBack, onLogin }: Props) {
  const [role, setRole] = useState<"student" | "personnel" | "admin">("student");
  const [schoolId, setSchoolId] = useState("2024-09-1847");
  const [password, setPassword] = useState("••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSelectRole(r: "student" | "personnel" | "admin") {
    setRole(r);
    setError("");
    if (r === "student") {
      setSchoolId("2024-09-1847");
    } else if (r === "personnel") {
      setSchoolId("FAC-2024-089");
    } else {
      setSchoolId("ADMIN-CANTEEN-01");
    }
  }

  function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!schoolId.trim()) {
      setError("Please enter your School ID or Admin Username.");
      return;
    }
    onLogin(role);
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
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white"
          >
            <ArrowLeftIcon size={18} />
          </button>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              Campus Auth
            </span>
            <h1 className="text-xl font-black" style={{ fontFamily: "var(--font-display)" }}>
              Sign In to CAN-TECH
            </h1>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
        {/* Role Quick Selector */}
        <div>
          <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
            Log In As
          </label>
          <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
            {(["student", "personnel", "admin"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleSelectRole(r)}
                className={`py-2 px-1 rounded-xl text-xs font-extrabold capitalize transition-all flex flex-col items-center gap-0.5 ${
                  role === r
                    ? "bg-blue-800 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span>{r === "student" ? "🎒" : r === "personnel" ? "👔" : "⚡"}</span>
                <span className="text-[11px]">{r}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Credentials Form Card */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
          <div>
            <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide block mb-1">
              {role === "admin" ? "Admin Staff ID" : "School ID (LRN / Employee #)"}
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <UserIcon size={16} />
              </span>
              <input
                type="text"
                value={schoolId}
                onChange={(e) => setSchoolId(e.target.value)}
                placeholder="e.g. 2024-09-1847"
                className="w-full pl-9 pr-3 py-3 text-xs font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                Password
              </label>
              <button type="button" className="text-[10px] text-blue-700 font-bold hover:underline">
                Forgot?
              </button>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <ShieldCheckIcon size={16} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-semibold px-1">{error}</p>
          )}

          <button
            type="button"
            onClick={handleLoginSubmit}
            className="w-full py-3.5 rounded-2xl text-white font-extrabold text-sm shadow-lg shadow-blue-700/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
            style={{
              background: role === "admin"
                ? "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)"
                : "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
              fontFamily: "var(--font-display)",
            }}
          >
            <span>{role === "admin" ? "Open Staff Admin Console" : "Log In to Campus Canteen"}</span>
            <span>→</span>
          </button>
        </div>

        {/* Quick Demo Assist */}
        <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-3.5 flex items-start gap-2.5">
          <span className="text-lg">💡</span>
          <div className="text-[11px] text-emerald-900 leading-tight">
            <p className="font-bold text-emerald-800 mb-0.5">Quick Demo Switcher:</p>
            <p className="text-emerald-700/90">
              Tap <strong>Student</strong>, <strong>Personnel</strong>, or <strong>Admin</strong> above to test all features instantly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
