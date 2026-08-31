import React from "react";

type Props = {
  children: React.ReactNode;
  activeScreenTitle?: string;
  activeScreenNumber?: string;
  osType?: "ios" | "android";
};

export default function DeviceFrame({
  children,
  activeScreenTitle,
  activeScreenNumber,
  osType = "ios",
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center p-2 sm:p-4">
      {/* Device Outer Chassis */}
      <div
        className="w-[380px] h-[780px] max-w-[95vw] max-h-[92vh] bg-slate-950 rounded-[48px] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.65)] border-4 border-slate-800 relative flex flex-col overflow-hidden transition-all duration-300 ring-1 ring-white/10"
      >
        {/* Device Speaker & Camera Notch / Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-950 rounded-full z-40 flex items-center justify-center gap-2 border border-slate-800 shadow-sm pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-blue-900"></div>
          </div>
          <div className="w-8 h-1 rounded-full bg-slate-800"></div>
        </div>

        {/* Device Screen Bezel Inner */}
        <div className="w-full h-full bg-slate-50 rounded-[38px] overflow-hidden flex flex-col relative z-10">
          {/* iOS / Android Status Bar */}
          <div className="h-9 px-6 pt-2 pb-1 flex items-center justify-between text-[11px] font-bold text-slate-800 select-none z-30 pointer-events-none flex-shrink-0 bg-transparent">
            <span className="tracking-tight font-semibold">12:15</span>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[10px] font-extrabold tracking-tighter">5G</span>
              <span>📶</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Main App Viewport */}
          <div className="flex-1 w-full overflow-hidden relative flex flex-col">
            {children}
          </div>

          {/* Bottom Gesture Home Indicator Bar */}
          <div className="h-5 bg-transparent flex items-center justify-center z-30 pointer-events-none flex-shrink-0">
            <div className="w-32 h-1 bg-slate-400/80 rounded-full" />
          </div>
        </div>
      </div>

      {/* Screen Identification Pill below device */}
      {activeScreenNumber && (
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-200 text-xs shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-extrabold text-emerald-300 font-mono">{activeScreenNumber}</span>
          <span className="text-slate-400">•</span>
          <span className="font-semibold text-slate-300">{activeScreenTitle}</span>
        </div>
      )}
    </div>
  );
}
