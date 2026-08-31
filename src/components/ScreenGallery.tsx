import React from "react";
import { SparklesIcon, ChevronRightIcon, CheckIcon, ShieldCheckIcon, ClockIcon, QRIcon } from "./Icons";

export type ScreenItemSpec = {
  num: string;
  id: string;
  title: string;
  category: string;
  categoryGroup: string;
  badgeColor: string;
  description: string;
  keyFeatures: string[];
  role: "Student/Faculty" | "Staff/Admin" | "Universal";
};

export const ALL_10_SCREENS: ScreenItemSpec[] = [
  {
    num: "Screen 1",
    id: "splash",
    title: "Welcome / Splash Screen",
    category: "1. Onboarding & Registration",
    categoryGroup: "Onboarding & Registration",
    badgeColor: "#2563EB",
    role: "Universal",
    description: "Brand entry point introducing CAN-TECH with modern stylized lunchbox + network icon and key value propositions.",
    keyFeatures: [
      "Modern stylized CAN-TECH logo (lunchbox + network sync)",
      "Welcome headline: 'Fast, Fresh Canteen Services'",
      "Instant 'Log In' and 'Sign Up' entry buttons",
      "San Isidro NHS campus affiliation badge",
    ],
  },
  {
    num: "Screen 2",
    id: "signup",
    title: "Sign-Up (Student / Faculty)",
    category: "1. Onboarding & Registration",
    categoryGroup: "Onboarding & Registration",
    badgeColor: "#2563EB",
    role: "Student/Faculty",
    description: "User registration with campus role toggle, mandatory school ID check, institutional email validation, and strong password meter.",
    keyFeatures: [
      "User role toggle: '🎒 I am a Student' vs '👔 I am Personnel'",
      "Mandatory School ID field with registrar format validation",
      "Institutional email verification (@student.shs.edu.ph / @shs.edu.ph)",
      "Strong password meter with 4-point security criteria check",
    ],
  },
  {
    num: "Screen 3",
    id: "home",
    title: "Home / Main Dashboard",
    category: "2. Core User Experience",
    categoryGroup: "Core User Experience",
    badgeColor: "#10B981",
    role: "Student/Faculty",
    description: "Post-login hub with personalized greeting, live queue position banner, announcements carousel, and quick favorites order.",
    keyFeatures: [
      "Personalized greeting ('Hello, Maria Santos Andres! 👋')",
      "Visually prominent food search bar with filter triggers",
      "Interactive Canteen Announcements & Daily Specials carousel",
      "Quick-order section for '❤️ Favorites' with 1-tap re-order",
    ],
  },
  {
    num: "Screen 4",
    id: "menu",
    title: "Digital Menu (Menu Browsing)",
    category: "2. Core User Experience",
    categoryGroup: "Core User Experience",
    badgeColor: "#10B981",
    role: "Student/Faculty",
    description: "Detailed catalog categorized into Meals, Snacks, Drinks, and Combos with live stock counts and availability flags.",
    keyFeatures: [
      "Categories: 'Meals', 'Snacks', 'Drinks', and 'Combos'",
      "High-res photography, calories, prep time, price in ₱",
      "Crucial availability indicators: 🟢 'In Stock' vs 🔴 'Out of Stock'",
      "Live stock remaining counter (e.g. '18 left') and favorite hearts",
    ],
  },
  {
    num: "Screen 5",
    id: "cart",
    title: "Cart & Checkout (Online Ordering)",
    category: "3. Advanced Functionality",
    categoryGroup: "Advanced Functionality",
    badgeColor: "#F59E0B",
    role: "Student/Faculty",
    description: "Order checkout featuring specific pickup time slot picker, Advance Reservation checkbox, and contactless payment methods.",
    keyFeatures: [
      "Itemized cart list with +/- quantity counters and subtotal",
      "Pickup Time-Picker: 10:30 AM (Recess), 12:15 PM (Lunch), etc.",
      "Checkbox toggle for 'Mark as Advance Reservation' with date picker",
      "Contactless Campus RFID Student Wallet / GCash / Cash payment",
    ],
  },
  {
    num: "Screen 6",
    id: "track",
    title: "Digital Queue Management",
    category: "3. Advanced Functionality",
    categoryGroup: "Advanced Functionality",
    badgeColor: "#F59E0B",
    role: "Student/Faculty",
    description: "Real-time Order Status Tracker with live progress timeline informing students exactly when to claim meals.",
    keyFeatures: [
      "Progress timeline states: Pending ➔ Preparing ➔ Ready for Pickup",
      "Live Queue position display ('Queue Position: #3 in line')",
      "Estimated wait time countdown and Counter 2 pickup station",
      "Interactive Step-by-Step simulator to test states live",
    ],
  },
  {
    num: "Screen 7",
    id: "confirmation",
    title: "Order Confirmation & Ticket",
    category: "4. Pickup and Post-Order",
    categoryGroup: "Pickup and Post-Order",
    badgeColor: "#8B5CF6",
    role: "Student/Faculty",
    description: "Perforated digital ticket pass featuring a unique large scannable QR Code and direct link back to live queue tracker.",
    keyFeatures: [
      "Detailed summary of ordered items, scheduled slot, and station",
      "Unique large scannable QR Code + 6-digit order code (CT-924801)",
      "Prominent 'Check Status' button directly linked to Screen 6",
      "Campus RFID balance verification badge and wallet save actions",
    ],
  },
  {
    num: "Screen 8",
    id: "history",
    title: "Order History & Favorites",
    category: "4. Pickup and Post-Order",
    categoryGroup: "Pickup and Post-Order",
    badgeColor: "#8B5CF6",
    role: "Student/Faculty",
    description: "Filterable past order receipts with 1-tap 'Reorder All Items' button plus a dedicated Favorites management tab.",
    keyFeatures: [
      "Filterable history of past receipts with expandable items",
      "1-Tap '🔄 Reorder All Items' button (re-loads cart instantly)",
      "Dedicated '❤️ Favorites' tab for rapid repeat selection",
      "Detailed timestamp, meal period, and total spent history",
    ],
  },
  {
    num: "Screen 9",
    id: "admin",
    title: "Canteen Admin Dashboard (Overview)",
    category: "5. Canteen Operations",
    categoryGroup: "Canteen Operations",
    badgeColor: "#059669",
    role: "Staff/Admin",
    description: "Self-contained high-level overview screen for canteen staff displaying key operational metrics and live order search.",
    keyFeatures: [
      "Key Metrics: Total Pending Orders, Ready for Pickup, Urgent Low Stock",
      "Quick search bar for active orders by Order ID or Student Name",
      "Live order queue cards with 1-click status transition buttons",
      "Fast switch to Screen 10 Inventory Management",
    ],
  },
  {
    num: "Screen 10",
    id: "inventory",
    title: "Inventory & Availability Management",
    category: "5. Canteen Operations",
    categoryGroup: "Canteen Operations",
    badgeColor: "#059669",
    role: "Staff/Admin",
    description: "Staff feature allowing instant toggle of 'In Stock' / 'Out of Stock' and real-time stock count limit editing to prevent overordering.",
    keyFeatures: [
      "Interactive list of all menu items with search and categories",
      "Simple toggle switch to mark items 'In Stock' or 'Out of Stock'",
      "Stock count adjusters (+/- buttons or counts e.g. '15 left')",
      "Live synchronized updates with Screen 4 Digital Menu",
    ],
  },
];

type Props = {
  onSelectScreen: (screenId: string) => void;
  activeScreenId: string;
};

export default function ScreenGallery({ onSelectScreen, activeScreenId }: Props) {
  const groups = [
    "Onboarding & Registration",
    "Core User Experience",
    "Advanced Functionality",
    "Pickup and Post-Order",
    "Canteen Operations",
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 select-none text-left">
      {/* Gallery Header */}
      <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/50 text-blue-300 text-xs font-bold uppercase tracking-wider mb-2">
            <SparklesIcon size={14} color="#60A5FA" />
            <span>High-Fidelity Mobile Application Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white" style={{ fontFamily: "var(--font-display)" }}>
            CAN-TECH: 10 Mobile Application Screens
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl">
            Complete design system and interactive application flow for San Isidro National High School Canteen.
            Click any screen below to launch and interact in the mobile device simulator.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-2xl">
          <span className="text-xs font-bold text-slate-400 px-2">Total Screens:</span>
          <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 font-mono font-black text-xs border border-emerald-400/30">
            10 / 10 Complete
          </span>
        </div>
      </div>

      {/* Screen Cards Grid by Category */}
      <div className="space-y-10">
        {groups.map((groupTitle, gIdx) => {
          const groupScreens = ALL_10_SCREENS.filter((s) => s.categoryGroup === groupTitle);

          return (
            <div key={groupTitle} className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-blue-600/30 border border-blue-500/40 text-blue-400 text-xs font-black flex items-center justify-center font-mono">
                  {gIdx + 1}
                </span>
                <h3
                  className="text-base sm:text-lg font-black text-slate-200 tracking-wide"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {groupTitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groupScreens.map((screen) => {
                  const isActive = activeScreenId === screen.id;

                  return (
                    <div
                      key={screen.id}
                      onClick={() => onSelectScreen(screen.id)}
                      className={`rounded-3xl p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                        isActive
                          ? "bg-slate-900 border-blue-500 ring-2 ring-blue-500/40 shadow-xl shadow-blue-950/50"
                          : "bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900 shadow-md"
                      }`}
                    >
                      {/* Top Bar with Number & Role */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white shadow-xs font-mono"
                            style={{ background: screen.badgeColor, fontFamily: "var(--font-display)" }}
                          >
                            {screen.num}
                          </span>

                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                              screen.role === "Staff/Admin"
                                ? "bg-purple-950/60 text-purple-300 border-purple-800/50"
                                : "bg-blue-950/60 text-blue-300 border-blue-800/50"
                            }`}
                          >
                            Role: {screen.role}
                          </span>
                        </div>

                        <h4
                          className="text-base font-black text-white leading-tight mb-1.5"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {screen.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed mb-4">
                          {screen.description}
                        </p>

                        {/* Key Features Checklist */}
                        <div className="space-y-1.5 pt-2 border-t border-slate-800/80 mb-4">
                          {screen.keyFeatures.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-start gap-2 text-[11px] text-slate-300">
                              <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                              <span className="leading-snug">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Launch Button CTA */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectScreen(screen.id);
                        }}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all transform active:scale-98 ${
                          isActive
                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                            : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        <span>{isActive ? "Currently Active in Device Simulator" : `Launch ${screen.num}`}</span>
                        <span>→</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
