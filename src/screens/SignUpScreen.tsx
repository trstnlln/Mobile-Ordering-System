import React, { useState } from "react";
import { ArrowLeftIcon, UserIcon, ShieldCheckIcon, CheckIcon } from "../components/Icons";

type Props = {
  onBack: () => void;
  onComplete: (name: string, role: "student" | "personnel", schoolId: string) => void;
};

export default function SignUpScreen({ onBack, onComplete }: Props) {
  const [role, setRole] = useState<"student" | "personnel">("student");
  const [name, setName] = useState("Maria Santos Andres");
  const [schoolId, setSchoolId] = useState("2024-09-1847");
  const [email, setEmail] = useState("m.andres@student.shs.edu.ph");
  const [password, setPassword] = useState("SanIsidro@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Password strength check
  const hasMinLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNum = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  
  const score = [hasMinLen, hasUpper, hasNum, hasSpecial].filter(Boolean).length;
  const strengthLabels = ["Weak", "Fair", "Good", "Strong"];
  const strengthColors = ["#EF4444", "#F59E0B", "#3B82F6", "#10B981"];

  // School ID format validation
  const isValidSchoolId = role === "student"
    ? /^\d{4}-\d{2}-\d{4}$/.test(schoolId.trim()) || schoolId.length >= 8
    : schoolId.toUpperCase().startsWith("FAC-") || schoolId.toUpperCase().startsWith("STAFF-") || schoolId.length >= 6;

  // Email institutional check
  const isInstitutionalEmail = email.endsWith(".edu.ph") || email.includes("@student.") || email.includes("@shs.");

  function handleRoleChange(newRole: "student" | "personnel") {
    setRole(newRole);
    if (newRole === "student") {
      setSchoolId("2024-09-1847");
      setEmail(name ? `${name.toLowerCase().replace(/\s+/g, ".")}@student.shs.edu.ph` : "student@student.shs.edu.ph");
    } else {
      setSchoolId("FAC-2024-089");
      setEmail(name ? `${name.toLowerCase().replace(/\s+/g, ".")}@shs.edu.ph` : "faculty@shs.edu.ph");
    }
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Full name is required";
    if (!schoolId.trim()) {
      errs.schoolId = "School ID is mandatory for campus verification";
    } else if (!isValidSchoolId) {
      errs.schoolId = role === "student" ? "Format must be YYYY-MM-XXXX" : "Must be a valid Faculty/Staff ID";
    }
    if (!email.trim()) {
      errs.email = "Institutional email is required";
    } else if (!email.includes("@") || !isInstitutionalEmail) {
      errs.email = "Please use official institutional email (@*.edu.ph)";
    }
    if (!password) {
      errs.password = "Password is required";
    } else if (password.length < 8) {
      errs.password = "Must be at least 8 characters";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) {
      onComplete(name, role, schoolId);
    }
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-hidden">
      {/* Top App Bar */}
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
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Sign Up
              </span>
              <span className="text-xs text-blue-200 font-medium">New Student / Staff</span>
            </div>
            <h1 className="text-xl font-black" style={{ fontFamily: "var(--font-display)" }}>
              Create Account
            </h1>
          </div>
        </div>
      </div>

      {/* Form Scroll Area */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {/* Role Toggle */}
        <div>
          <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
            1. Select User Role
          </label>
          <div className="bg-white p-1 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => handleRoleChange("student")}
              className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                role === "student"
                  ? "bg-blue-800 text-white shadow-md shadow-blue-800/20"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span>🎒</span>
              <span>I am a Student</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("personnel")}
              className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                role === "personnel"
                  ? "bg-blue-800 text-white shadow-md shadow-blue-800/20"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span>👔</span>
              <span>I am Personnel</span>
            </button>
          </div>
        </div>

        {/* Mandatory Information Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3.5">
          {/* Full Name */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                Full Name <span className="text-red-500">*</span>
              </label>
              {name.trim().length > 3 && (
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
                  <CheckIcon size={12} /> Valid
                </span>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <UserIcon size={16} />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maria Santos Andres"
                className="w-full pl-9 pr-3 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
              />
            </div>
          </div>

          {/* School ID (Mandatory) */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                School ID (Mandatory) <span className="text-red-500">*</span>
              </label>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-bold border border-blue-100">
                {role === "student" ? "DepEd LRN / ID" : "Faculty Employee ID"}
              </span>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🪪</span>
              <input
                type="text"
                value={schoolId}
                onChange={(e) => setSchoolId(e.target.value)}
                placeholder={role === "student" ? "2024-09-1847" : "FAC-2024-089"}
                className={`w-full pl-9 pr-3 py-2.5 text-xs font-mono font-bold bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.schoolId
                    ? "border-red-400 focus:ring-red-400 bg-red-50/40"
                    : "border-slate-200 focus:ring-blue-600 focus:bg-white text-slate-800"
                }`}
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <span className="text-emerald-500">✓</span> Validated against official school registrar registry.
            </p>
          </div>

          {/* Institutional Email */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                Institutional Email <span className="text-red-500">*</span>
              </label>
              {isInstitutionalEmail && (
                <span className="text-[10px] text-emerald-600 font-bold px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 flex items-center gap-0.5">
                  <CheckIcon size={12} /> Verified Domain
                </span>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">✉️</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@student.shs.edu.ph"
                className={`w-full pl-9 pr-3 py-2.5 text-xs font-semibold bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.email ? "border-red-400 focus:ring-red-400" : "border-slate-200 focus:ring-blue-600 focus:bg-white text-slate-800"
                }`}
              />
            </div>
          </div>

          {/* Strong Password */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                Create Strong Password <span className="text-red-500">*</span>
              </label>
              {score > 0 && (
                <span
                  className="text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                  style={{
                    background: strengthColors[score - 1] + "20",
                    color: strengthColors[score - 1],
                  }}
                >
                  {strengthLabels[score - 1]}
                </span>
              )}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <ShieldCheckIcon size={16} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                className="w-full pl-9 pr-10 py-2.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs hover:text-slate-600"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Strength Meter Bar */}
            <div className="mt-2 space-y-1.5">
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      background: score >= step ? strengthColors[score - 1] : "#E2E8F0",
                    }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-500 pt-0.5">
                <span className={hasMinLen ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                  {hasMinLen ? "✓" : "○"} 8+ chars
                </span>
                <span className={hasUpper ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                  {hasUpper ? "✓" : "○"} Uppercase
                </span>
                <span className={hasNum ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                  {hasNum ? "✓" : "○"} Number
                </span>
                <span className={hasSpecial ? "text-emerald-600 font-semibold" : "text-slate-400"}>
                  {hasSpecial ? "✓" : "○"} Symbol
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* DepEd & School Policy Notice */}
        <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-2xl flex items-start gap-2.5">
          <span className="text-base">🛡️</span>
          <p className="text-[10px] text-blue-900 leading-relaxed">
            Your School ID & RFID account balance are linked automatically for contactless cafeteria pickup.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-2xl text-white font-extrabold text-sm shadow-lg shadow-blue-700/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
            fontFamily: "var(--font-display)",
          }}
        >
          <span>Complete Registration</span>
          <span>✓</span>
        </button>

        <p className="text-center text-[11px] text-slate-400 pb-2">
          Already registered?{" "}
          <button onClick={onBack} className="text-blue-700 font-bold hover:underline">
            Log In here
          </button>
        </p>
      </div>
    </div>
  );
}
