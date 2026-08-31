import React from "react";
import { LogoIcon, SparklesIcon, ClockIcon, ShieldCheckIcon } from "../components/Icons";

type Props = {
  onLogin: () => void;
  onSignUp: () => void;
};

export default function SplashScreen({ onLogin, onSignUp }: Props) {
  return (
    <div
      className="flex flex-col min-h-full h-full relative select-none overflow-hidden text-left"
      style={{
        background: "linear-gradient(175deg, #00124D 0%, #00249C 40%, #0A3CD2 80%, #0284C7 130%)",
      }}
    >
      {/* Background ambient lighting matching seal colors */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full opacity-20 blur-2xl"
          style={{ width: 340, height: 340, background: "#FACC15", top: -60, right: -60 }}
        />
        <div
          className="absolute rounded-full opacity-25 blur-3xl"
          style={{ width: 280, height: 280, background: "#38BDF8", bottom: 180, left: -60 }}
        />
      </div>

      {/* Top Header & Branding */}
      <div className="relative z-10 pt-6 px-5 flex flex-col items-center text-center">
        {/* School Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-amber-300/30 backdrop-blur-md mb-4 shadow-sm max-w-full">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          <span className="text-[10.5px] font-bold tracking-wide text-amber-200 uppercase truncate">
            Gov. Feliciano Leviste Memorial NHS
          </span>
        </div>

        {/* Logo Container */}
        <div className="relative my-2 transform hover:scale-105 transition-transform duration-300 drop-shadow-xl">
          <LogoIcon size={104} />
        </div>

        {/* Title */}
        <h1
          className="text-white text-3xl font-black tracking-tight mt-2 mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          CAN-TECH
        </h1>
        <p className="text-amber-300 text-xs font-black tracking-widest uppercase mb-1">
          GFLMNHS Smart Canteen System
        </p>
        <p className="text-blue-100/80 text-[11px] font-medium">
          Lemery, Batangas · Established 1946
        </p>
      </div>

      {/* Feature Highlights Card (Center Hero) */}
      <div className="relative z-10 flex-1 px-5 flex flex-col justify-center py-2">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 shadow-xl text-white space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300 flex-shrink-0">
              <SparklesIcon size={18} />
            </div>
            <div>
              <p className="text-xs font-bold font-['Nunito'] text-white">Skip the Canteen Rush</p>
              <p className="text-[11px] text-blue-100/80">Order ahead from your classroom or faculty room</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-sky-300 flex-shrink-0">
              <ClockIcon size={18} />
            </div>
            <div>
              <p className="text-xs font-bold font-['Nunito'] text-white">Scheduled Recess & Lunch Pick-Up</p>
              <p className="text-[11px] text-blue-100/80">Reserve hot meals for specific bell periods</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-emerald-400/20 border border-emerald-300/40 flex items-center justify-center text-emerald-300 flex-shrink-0">
              <ShieldCheckIcon size={18} />
            </div>
            <div>
              <p className="text-xs font-bold font-['Nunito'] text-white">Live Digital Queue & QR Tickets</p>
              <p className="text-[11px] text-blue-100/80">Instant scannable confirmation & status tracker</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Sheet */}
      <div
        className="relative z-10 bg-white rounded-t-[32px] px-6 pt-5 pb-7 shadow-2xl flex flex-col"
        style={{
          boxShadow: "0 -10px 40px rgba(0,0,0,0.15)",
        }}
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-3" />
        
        <h2
          className="text-lg font-black text-slate-900 text-center mb-0.5"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Welcome GFLMNHS Community
        </h2>
        <p className="text-center text-slate-500 text-xs mb-5 px-2">
          Fast, nutritious canteen ordering for Levisteans.
        </p>

        <div className="flex flex-col gap-2.5">
          <button
            onClick={onLogin}
            className="w-full py-3.5 px-4 rounded-2xl text-white font-extrabold text-sm shadow-lg shadow-blue-900/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
            style={{
              background: "linear-gradient(135deg, #001B80 0%, #002EA8 100%)",
              fontFamily: "var(--font-display)",
            }}
          >
            <span>Log In to Account</span>
            <span className="text-base">→</span>
          </button>

          <button
            onClick={onSignUp}
            className="w-full py-3.5 px-4 rounded-2xl font-extrabold text-sm border-2 border-blue-100 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
            style={{
              background: "#EEF2FF",
              color: "#00249C",
              fontFamily: "var(--font-display)",
            }}
          >
            <span>Sign Up (New Student / Faculty)</span>
          </button>
        </div>

        <p className="text-center text-[9.5px] text-slate-400 mt-3.5 font-medium">
          Official Portal · Gov. Feliciano Leviste Memorial National High School · Lemery, Batangas
        </p>
      </div>
    </div>
  );
}
