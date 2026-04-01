"use client";

import { useState, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface FormData {
  name: string;
  place: string;
  phone: string;
  noOfPerson: number;
  showDate: string;
  showTime: string;
  movieNameEn: string;
  seatNumber: string[];
  seatSelectionError: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const SHOW_TIMES = [
  { label: "10:00 AM", value: "10:00" },
  { label: "01:00 PM", value: "13:00" },
  { label: "04:00 PM", value: "16:00" },
  { label: "07:00 PM", value: "19:00" },
  { label: "10:00 PM", value: "22:00" },
];

const MOVIE_LIST = [
  { label: "Jai Mata Di", value: "jai_mata_di" },
  { label: "Har Har Mahadev", value: "har_har_mahadev" },
  { label: "Kedarnath", value: "kedarnath" },
  { label: "The Kashmir Files", value: "kashmir_files" },
];

// Seat layout — '$' = aisle
const SEAT_STRUCTURE: string[][] = [
  ['F-1', 'F-2', 'F-3', 'F-4', 'F-5', 'F-6', 'F-7', 'F-8', '$', 'F-9', 'F-10', 'F-11', 'F-12', 'F-13', 'F-14', 'F-15', 'F-16'],
  ['E-1', 'E-2', 'E-3', 'E-4', 'E-5', 'E-6', 'E-7', 'E-8', '$', 'E-9', 'E-10', 'E-11', 'E-12', 'E-13', 'E-14', 'E-15', 'E-16'],
  ['D-1', 'D-2', 'D-3', 'D-4', 'D-5', 'D-6', 'D-7', 'D-8', '$', 'D-9', 'D-10', 'D-11', 'D-12', 'D-13', 'D-14', 'D-15', 'D-16'],
  ['C-1', 'C-2', 'C-3', 'C-4', 'C-5', 'C-6', 'C-7', 'C-8', '$', 'C-9', 'C-10', 'C-11', 'C-12', 'C-13', 'C-14', 'C-15', 'C-16'],
  ['B-1', 'B-2', 'B-3', 'B-4', 'B-5', 'B-6', 'B-7', 'B-8', '$', 'B-9', 'B-10', 'B-11', 'B-12', 'B-13', 'B-14', 'B-15', 'B-16'],
  ['A-1', 'A-2', 'A-3', 'A-4', 'A-5', 'A-6', 'A-7', 'A-8', '$', 'A-9', 'A-10', 'A-11', 'A-12', 'A-13', 'A-14', 'A-15', 'A-16'],
];;

const BOOKED_SEATS = ["A-2", "B-5", "C-7", "D-1", "E-4", "F-9", "A-8", "B-3"];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

function getMaxDateStr() {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().split("T")[0];
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StepIndicator({ step }: { step: number }) {
  const steps = ["Details", "Seats", "Ticket"];
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((label, i) => {
        const idx = i + 1;
        const active = step === idx;
        const done = step > idx;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                  ${done ? "bg-primary border-primary text-white" : active ? "bg-white border-primary text-primary" : "bg-transparent border-stone-300 text-stone-400"}`}
              >
                {done ? "✓" : idx}
              </div>
              <span className={`text-xs font-semibold tracking-widest uppercase ${active ? "text-primary" : done ? "text-primary/80" : "text-stone-400"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-16 h-px mx-2 mb-5 transition-colors duration-300 ${done ? "bg-primary" : "bg-stone-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function BookingForm({
  formData,
  onChange,
}: {
  formData: FormData;
  onChange: (key: keyof FormData, value: string | number) => void;
}) {
  const inputClass =
    "w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 transition text-sm";
  const labelClass = "block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-1";

  return (
    <div className="space-y-5">
      {/* Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Name *</label>
          <input
            className={inputClass}
            placeholder="Enter name"
            value={formData.name}
            onChange={(e) => onChange("name", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>City / Place</label>
          <input
            className={inputClass}
            placeholder="Enter city / place"
            value={formData.place}
            onChange={(e) => onChange("place", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>Phone</label>
          <input
            className={inputClass}
            placeholder="Enter phone"
            value={formData.phone}
            onChange={(e) => onChange("phone", e.target.value)}
          />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={labelClass}>No. of Persons *</label>
          <input
            type="number"
            min={1}
            max={4}
            className={inputClass}
            value={formData.noOfPerson}
            onChange={(e) => onChange("noOfPerson", Math.min(4, Math.max(1, Number(e.target.value))))}
          />
        </div>
        <div>
          <label className={labelClass}>Show Date</label>
          <input
            type="date"
            className={inputClass}
            value={formData.showDate}
            min={getTodayStr()}
            max={getMaxDateStr()}
            onChange={(e) => onChange("showDate", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass}>Show Time</label>
          <select
            className={inputClass}
            value={formData.showTime}
            onChange={(e) => onChange("showTime", e.target.value)}
          >
            <option value="">— Select —</option>
            {SHOW_TIMES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Movie</label>
          <select
            className={inputClass}
            value={formData.movieNameEn}
            onChange={(e) => onChange("movieNameEn", e.target.value)}
          >
            <option value="">— Select —</option>
            {MOVIE_LIST.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

function SeatSelector({
  formData,
  onSeatClick,
}: {
  formData: FormData;
  onSeatClick: (seat: string) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      {formData.seatSelectionError && (
        <p className="text-red-400 text-sm font-medium mb-1">
          Please select at least {formData.noOfPerson} seat(s).
        </p>
      )}

      {/* Legend */}
      <div className="flex gap-6 mb-3 text-xs text-stone-500 font-medium tracking-wide">
        {[
          { color: "bg-stone-100 border-stone-300", label: "Available" },
          { color: "bg-primary border-primary", label: "Selected" },
          { color: "bg-stone-300 border-stone-200 opacity-60", label: "Booked" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded ${color} border`} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* Seat grid */}
      <div className="space-y-2">
        {SEAT_STRUCTURE.map((row, ri) => (
          <div key={ri} className="flex gap-1.5 items-center">
            {row.map((seat, si) =>
              seat === "$" ? (
                <div key={si} className="w-5" />
              ) : (
                <button
                  key={si}
                  disabled={BOOKED_SEATS.includes(seat)}
                  onClick={() => onSeatClick(seat)}
                  className={`w-9 h-9 rounded text-xs font-bold border transition-all duration-150
                    ${BOOKED_SEATS.includes(seat)
                      ? "bg-stone-200 border-stone-300 text-stone-400 cursor-not-allowed opacity-50"
                      : formData.seatNumber.includes(seat)
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/30 scale-105"
                      : "bg-white border-stone-300 text-stone-600 hover:border-primary hover:text-primary cursor-pointer"
                    }`}
                >
                  {seat}
                </button>
              )
            )}
          </div>
        ))}
      </div>

      {/* Screen */}
      <div className="mt-6 w-64 text-center">
        <div className="h-1.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent rounded-full mb-1" />
        <span className="text-xs tracking-[0.3em] uppercase text-stone-400 font-semibold">Screen</span>
      </div>
    </div>
  );
}

function Ticket({ formData }: { formData: FormData }) {
  const movie = MOVIE_LIST.find((m) => m.value === formData.movieNameEn)?.label ?? "—";
  const time = SHOW_TIMES.find((t) => t.value === formData.showTime)?.label ?? "—";

  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-md bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xl">
        {/* Top accent */}
        <div className="h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400">Movie</p>
              <p className="text-lg font-bold text-amber-500">{movie}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-stone-400">Seats</p>
              <p className="text-sm font-bold text-stone-800">{formData.seatNumber.join(", ") || "—"}</p>
            </div>
          </div>

          {/* Dashed divider */}
          <div className="border-t border-dashed border-stone-200 relative">
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-stone-50" />
            <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-stone-50" />
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: "Name", value: formData.name || "—" },
              { label: "City", value: formData.place || "—" },
              { label: "Phone", value: formData.phone || "—" },
              { label: "Persons", value: formData.noOfPerson },
              { label: "Date", value: formData.showDate || "—" },
              { label: "Time", value: time },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs uppercase tracking-widest text-stone-400">{label}</p>
                <p className="font-semibold text-stone-700">{String(value)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom accent */}
        <div className="h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function TicketBooking() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    place: "",
    phone: "",
    noOfPerson: 1,
    showDate: getTodayStr(),
    showTime: "",
    movieNameEn: "",
    seatNumber: [],
    seatSelectionError: false,
  });

  function handleChange(key: keyof FormData, value: string | number) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function handleSeatSelection(seat: string) {
    setFormData((prev) => {
      const selected = prev.seatNumber.includes(seat)
        ? prev.seatNumber.filter((s) => s !== seat)
        : prev.seatNumber.length < prev.noOfPerson
        ? [...prev.seatNumber, seat]
        : prev.seatNumber;
      return { ...prev, seatNumber: selected, seatSelectionError: false };
    });
  }

  function handleNext() {
    if (step === 1) {
      if (!formData.name || !formData.phone) return;
      setStep(2);
    } else if (step === 2) {
      if (formData.seatNumber.length < formData.noOfPerson) {
        setFormData((p) => ({ ...p, seatSelectionError: true }));
        return;
      }
      setStep(3);
    } else {
      window.print();
    }
  }

  function handleBack() {
    if (step > 1) setStep((prev) => (prev - 1) as 1 | 2 | 3);
  }

  function resetForm() {
    setStep(1);
    setFormData({
      name: "",
      place: "",
      phone: "",
      noOfPerson: 1,
      showDate: getTodayStr(),
      showTime: "",
      movieNameEn: "",
      seatNumber: [],
      seatSelectionError: false,
    });
  }

  const nextLabel = step === 1 ? "Select Seats →" : step === 2 ? "Generate Ticket →" : "🖨 Print";

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 flex items-start justify-center px-4 py-12 font-sans">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-black tracking-tight text-primary uppercase">
            Ticket Booking
          </h1>
          <p className="text-stone-400 text-sm mt-1 tracking-widest uppercase">
            Reserve your seats
          </p>
        </div>

        {/* Step indicator */}
        <StepIndicator step={step} />

        {/* Card */}
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-md">
          {step === 1 && (
            <BookingForm formData={formData} onChange={handleChange} />
          )}
          {step === 2 && (
            <SeatSelector formData={formData} onSeatClick={handleSeatSelection} />
          )}
          {step === 3 && <Ticket formData={formData} />}

          {/* Footer buttons */}
          <div className="flex items-center justify-between mt-8 pt-5 border-t border-stone-100">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="px-5 py-2 rounded-lg text-sm font-semibold border border-stone-300 text-stone-500 hover:border-stone-400 hover:text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              ← Back
            </button>

            <button
              onClick={resetForm}
              className="px-5 py-2 rounded-lg text-sm font-semibold border border-stone-300 text-stone-500 hover:border-red-400 hover:text-red-500 transition"
            >
              Reset
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-2 rounded-lg text-sm font-bold bg-primary/80 text-white cursor-pointer hover:bg-primary active:scale-95 transition-all shadow-lg shadow-slate-200/20"
            >
              {nextLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}