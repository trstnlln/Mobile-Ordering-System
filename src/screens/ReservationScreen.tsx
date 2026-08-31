import { useState } from "react";

const MEAL_PERIODS = ["Recess (9:30 AM)", "Lunch (12:00 PM)", "Afternoon (2:30 PM)"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const TODAY_IDX = new Date().getDay() - 1;

type Reservation = {
  id: number;
  day: string;
  period: string;
  meal: string;
  date: string;
};

type Props = {
  onBack?: () => void;
};

export default function ReservationScreen({ onBack }: Props = {}) {
  const [selDay, setSelDay] = useState(Math.max(0, TODAY_IDX));
  const [selPeriod, setSelPeriod] = useState(0);
  const [meal, setMeal] = useState("Chicken Adobo + Rice");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>([
    { id: 1, day: "Mon", period: "Lunch (12:00 PM)", meal: "Pork Sinigang", date: "Aug 26" },
  ]);

  function confirm() {
    if (!meal.trim()) return;
    setReservations((prev) => [
      {
        id: Date.now(),
        day: DAYS[selDay],
        period: MEAL_PERIODS[selPeriod],
        meal,
        date: `Aug ${26 + selDay}`,
      },
      ...prev,
    ]);
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 2500);
    setMeal("Chicken Adobo + Rice");
    setNotes("");
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-900 select-none overflow-y-auto pb-6 text-left">
      <div
        className="px-4 pt-3.5 pb-4 text-white flex-shrink-0 relative shadow-sm"
        style={{ background: "linear-gradient(135deg, #0F2942 0%, #1E40AF 100%)" }}
      >
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center text-white"
            >
              ←
            </button>
          )}
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Pre-Order
              </span>
              <span className="text-xs text-blue-200">Meal Scheduling</span>
            </div>
            <h1 className="text-xl font-black tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              Advance Reservation 📅
            </h1>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Day selector */}
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: "var(--color-surface)", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-display)" }}
          >
            Select Day
          </p>
          <div className="flex gap-2">
            {DAYS.map((d, i) => (
              <button
                key={d}
                onClick={() => setSelDay(i)}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={{
                  fontFamily: "var(--font-display)",
                  background: selDay === i ? "var(--color-brand)" : "var(--color-bg)",
                  color: selDay === i ? "#fff" : "var(--color-muted)",
                }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Period selector */}
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: "var(--color-surface)", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-display)" }}
          >
            Meal Period
          </p>
          <div className="flex flex-col gap-2">
            {MEAL_PERIODS.map((p, i) => (
              <button
                key={p}
                onClick={() => setSelPeriod(i)}
                className="flex items-center gap-3 p-3 rounded-xl text-sm text-left transition-all"
                style={{
                  background: selPeriod === i ? "var(--color-brand-light)" : "var(--color-bg)",
                  border: selPeriod === i ? "2px solid var(--color-brand)" : "2px solid transparent",
                }}
              >
                <span
                  className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{
                    background: selPeriod === i ? "var(--color-brand)" : "var(--color-border)",
                  }}
                >
                  {selPeriod === i && <span className="w-2 h-2 rounded-full bg-white" />}
                </span>
                <span
                  style={{
                    color: selPeriod === i ? "var(--color-brand)" : "var(--color-text)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                  }}
                >
                  {p}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Meal input */}
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: "var(--color-surface)", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}
        >
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "var(--color-muted)", fontFamily: "var(--font-display)" }}
          >
            Preferred Meal
          </p>
          <input
            value={meal}
            onChange={(e) => setMeal(e.target.value)}
            placeholder="e.g. Chicken Adobo + Rice"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none"
            style={{
              background: "var(--color-bg)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
              fontFamily: "var(--font-body)",
            }}
          />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Special instructions (optional)"
            rows={2}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none mt-2 resize-none"
            style={{
              background: "var(--color-bg)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
              fontFamily: "var(--font-body)",
            }}
          />
        </div>

        <button
          onClick={confirm}
          className="w-full py-4 rounded-2xl text-white font-black text-base mb-6 transition-all"
          style={{
            background: confirmed ? "var(--color-green)" : "var(--color-brand)",
            fontFamily: "var(--font-display)",
          }}
        >
          {confirmed ? "✅ Reservation Confirmed!" : "Confirm Reservation"}
        </button>

        {/* Existing reservations */}
        {reservations.length > 0 && (
          <>
            <h2
              className="text-base font-bold mb-3"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-text)" }}
            >
              Upcoming Reservations
            </h2>
            <div className="flex flex-col gap-3">
              {reservations.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center gap-3 p-4 rounded-2xl"
                  style={{ background: "var(--color-surface)", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex flex-col items-center justify-center flex-shrink-0"
                    style={{ background: "var(--color-brand-light)" }}
                  >
                    <span className="text-sm font-black" style={{ color: "var(--color-brand)", fontFamily: "var(--font-display)" }}>
                      {r.day}
                    </span>
                    <span className="text-xs" style={{ color: "var(--color-brand)" }}>{r.date}</span>
                  </div>
                  <div>
                    <p
                      className="text-sm font-bold"
                      style={{ fontFamily: "var(--font-display)", color: "var(--color-text)" }}
                    >
                      {r.meal}
                    </p>
                    <p className="text-xs" style={{ color: "var(--color-muted)" }}>{r.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
