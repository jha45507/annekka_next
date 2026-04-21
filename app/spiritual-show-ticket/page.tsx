"use client";

import { useState, useRef, forwardRef, useEffect } from "react";
import TicketDesign from "./TicketDesign";
import api, { authApi, useApi } from "@/utils/apiRequest";
import { openMenu } from '@/context/signupModalSlice';
import { useDispatch } from "react-redux";
import { isLogin, setLogin } from "@/utils/isLogin";
import { useAlert } from "@/components/alertBox/AlertProvider";

// ─── Main Component ───────────────────────────────────────────────────────────
export default function TicketBooking() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<IFormData>({ ...IForm, showDate: getTodayStr() });
  const dispatch = useDispatch();

  const ticketRef = useRef<any>(null);
  const { showAlert } = useAlert();


  const [bookedSeats, setBookedSeats] = useState<string[]>([]);

  function handleChange(key: keyof IFormData, value: string | number) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function handleSeatSelection(seat: string) {
    setFormData((prev) => {
      const selected = prev.seatNumber.includes(seat)
        ? prev.seatNumber.filter((s) => s !== seat)
        : prev.seatNumber.length < prev.noOfPersons
          ? [...prev.seatNumber, seat]
          : prev.seatNumber;
      return { ...prev, seatNumber: selected, seatSelectionError: false };
    });
  }

  const handleOpenSignUpModal = () => dispatch(openMenu());

  async function handleNext() {

    setLogin(localStorage.getItem("web-token") ? true : false);
    if (step === 1) {
      

      if (!formData.name) {

        await showAlert("The Name field is required.", "error"); 
        return;
      } else if (!formData.place) {

        await showAlert("The Place field is required.", "error");
        return;
      }else if (!formData.phone) {

        await showAlert("The Phone field is required. min 10 digits", "error");
        return;
      }

      try {
        const res = await authApi.get("/movie-ticket/booked-seats", { params: { movieId: formData.movieId, showDate: formData.showDate, showTime: formData.showTime } });
        setBookedSeats(res?.data?.bookedSeats || []);
      } catch (error) {
        console.error("Error fetching booked seats:", error);
        setBookedSeats([]);
      }


      setStep(2);
    } else if (step === 2) {

      if (formData.seatNumber.length < formData.noOfPersons) {
        setFormData((p) => ({ ...p, seatSelectionError: true }));
        return;
      }

      if (!isLogin) {
        const res = await authFN()
        if (res === false) {
          handleOpenSignUpModal();
        }
        return;
      }

      const data = {
        "name": formData.name,
        "phone": formData.phone,
        "place": formData.place,
        "movieId": formData.movieId,
        "seatNumber": formData.seatNumber,
        "showDate": formData.showDate,
        "showTime": formData.showTime,
        "ticketNo": "",
        "noOfPersons": formData.noOfPersons,
        "ticketPrice": formData.noOfPersons * formData.ticketPrice,
      }

      try {
        const res: any = await authApi.post("/movie-ticket", { ...data });

        if (res?.status === 200 && res?.data?.data?.unavailableSeats?.length > 0) {
          setBookedSeats((prev) => [...prev, ...res?.data?.data?.unavailableSeats]);
          await showAlert(`Seats ${res?.data?.data?.unavailableSeats.join(", ")} are no longer available. Please select others.`, "error");
          setFormData((p) => ({ ...p, seatNumber: [] }));
          return;
        } else {
          setFormData((p) => ({ ...p, ticketNo: res?.data?.data?.ticketNo }));
        }
      } catch (error: any) {
        console.error("Error fetching booked seats:", error);
        await showAlert(error?.response?.data?.errors?.[0] || "An error occurred while booking your tickets. Please try again.", "error");
        return
      }

      setStep(3);
    } else {
      printTicket();
    }
  }

  function handleBack() {
    if (step > 1) setStep((prev) => (prev - 1) as 1 | 2 | 3);
  }

  function resetForm() {
    switch (step) {
      case 1:
      case 3:
        setFormData({ ...IForm, showDate: getTodayStr() });
        setStep(1);
        break;
      case 2:
        setFormData( (pre: any) => ({ ...pre, seatNumber: [] }));
        break;
      default:
        break;
    }
  }

  const nextLabel = step === 1 ? "Select Seats →" : step === 2 ? "Generate Ticket →" : "🖨 Print";

  const printTicket = () => {
    const content = ticketRef.current?.innerHTML;
    const printWindow = window.open('', '', 'width=280,height=600');

    if (!printWindow) return;

    printWindow.document.write(`
    <html>
      <head>
        <title>Print</title>
        <link rel="stylesheet" type="text/css" href="${window.location.origin}/style/spiritual-show-ticket.css" />
      </head>
      <body>
        <div style="width: 100%; padding: 10px;">
        <div style="max-width: 280px; margin: auto; border: 1px solid #000; padding: 10px;">
        ${content}

        </div>
        </div>
        <script>
          // This internal script waits for all resources (including CSS)
          window.onload = () => {
            window.focus();
            setTimeout(() => { 
              window.print(); 
              window.close(); 
            }, 500); // 500ms buffer for the browser to render CSS
          };
        </script>
      </body>
    </html>
  `);

    printWindow.document.close();
  };

  async function authFN() {

    if (isLogin) {
      return true;
    }

    const url = "/authanticate/token";
    const token = localStorage.getItem("web-token");

    if (!token) {
      setLogin(false);
      return false;
    };

    const res = await authApi.post(url, { token, userType: "siteUser" });

    if (!res.data.success) {
      localStorage.removeItem("web-token");
      setLogin(false);
      return false;
    };

    localStorage.setItem("isSiteUser", "true");
    setLogin(true);

    return true;
  }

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
            <SeatSelector formData={formData} bookedSeats={bookedSeats} onSeatClick={handleSeatSelection} />
          )}
          {step === 3 && <Ticket ref={ticketRef} formData={formData} />}

          {/* Footer buttons */}
          <div className="flex items-center justify-between mt-8 pt-5 border-t border-stone-100">
            {step !== 3 ?<button
              onClick={handleBack}
              disabled={step === 1}
              className="px-5 py-2 rounded-lg text-sm font-semibold border border-stone-300 text-stone-500 hover:border-stone-400 hover:text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              ← Back
            </button>:
            <button
              onClick={resetForm}
              className="px-5 py-2 cursor-pointer rounded-lg text-sm font-semibold border border-stone-300 text-stone-500 hover:border-stone-400 hover:text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              Book Another Ticket
            </button>

            }

           {step !== 3 && <button
              onClick={resetForm}
              className="px-5 py-2 rounded-lg text-sm font-semibold border border-stone-300 text-stone-500 hover:border-red-400 hover:text-red-500 transition"
            >
              Reset
            </button>}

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


export const IForm = {
  name: "",
  phone: "",
  place: "",
  seatNumber: [],
  showDate: new Date(),
  showTime: "",
  ticketNo: "",
  noOfPersons: 1,
  ticketPrice: 0,
  movieNameHi: "माँ वैष्णो देवी की महिमा",
  movieNameEn: "Maa Vaishno Devi Ki Mahima",
  durationEn: "Approx. 120 Minutes",
  durationHi: "लगभग 120 मिनट",
  seatSelectionError: false
}


// ─── Types ────────────────────────────────────────────────────────────────────
export interface IFormData {
  name: string;
  phone: string;
  place: string;
  seatNumber: string[];
  showDate: string;
  showTime: string;
  ticketNo: string;
  noOfPersons: number;
  ticketPrice: number;
  movieNameHi: string;
  movieNameEn: string;
  durationEn: string;
  durationHi: string;
  seatSelectionError: boolean;
  movieId?: string;
}

// // ─── Constants ────────────────────────────────────────────────────────────────
// const SHOW_TIMES = [
//   { label: "10:00 AM", value: "10:00" },
//   { label: "01:00 PM", value: "13:00" },
//   { label: "04:00 PM", value: "16:00" },
//   { label: "07:00 PM", value: "19:00" },
//   { label: "10:00 PM", value: "22:00" },
// ];

// const MOVIE_LIST = [
//   { label: "Jai Mata Di", value: "jai_mata_di" },
//   { label: "Har Har Mahadev", value: "har_har_mahadev" },
//   { label: "Kedarnath", value: "kedarnath" },
//   { label: "The Kashmir Files", value: "kashmir_files" },
// ];

// // Seat layout — '$' = aisle
// const SEAT_STRUCTURE: string[][] = [
//   ['F-1', 'F-2', 'F-3', 'F-4', 'F-5', 'F-6', 'F-7', 'F-8', '$', 'F-9', 'F-10', 'F-11', 'F-12', 'F-13', 'F-14', 'F-15', 'F-16'],
//   ['E-1', 'E-2', 'E-3', 'E-4', 'E-5', 'E-6', 'E-7', 'E-8', '$', 'E-9', 'E-10', 'E-11', 'E-12', 'E-13', 'E-14', 'E-15', 'E-16'],
//   ['D-1', 'D-2', 'D-3', 'D-4', 'D-5', 'D-6', 'D-7', 'D-8', '$', 'D-9', 'D-10', 'D-11', 'D-12', 'D-13', 'D-14', 'D-15', 'D-16'],
//   ['C-1', 'C-2', 'C-3', 'C-4', 'C-5', 'C-6', 'C-7', 'C-8', '$', 'C-9', 'C-10', 'C-11', 'C-12', 'C-13', 'C-14', 'C-15', 'C-16'],
//   ['B-1', 'B-2', 'B-3', 'B-4', 'B-5', 'B-6', 'B-7', 'B-8', '$', 'B-9', 'B-10', 'B-11', 'B-12', 'B-13', 'B-14', 'B-15', 'B-16'],
//   ['A-1', 'A-2', 'A-3', 'A-4', 'A-5', 'A-6', 'A-7', 'A-8', '$', 'A-9', 'A-10', 'A-11', 'A-12', 'A-13', 'A-14', 'A-15', 'A-16'],
// ];;

// const BOOKED_SEATS: string[] = [];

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
  formData: IFormData;
  onChange: (key: keyof IFormData, value: string | number) => void;
}) {
  const inputClass =
    "w-full bg-white border border-stone-300 rounded-lg px-3 py-2 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/40 transition text-sm disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed";
  const labelClass = "block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-1";

  const [movieData, setMovieData] = useState<IMovie>();

  function getShowTimesForMovie(movieId: string, movieList?: any[]) {
    const list = movieList || movieData?.movieList;

    const movie = list?.find(m => m._id === movieId);
    if (!movie) return [];


    onChange("movieNameEn", movie.movieNameEn);
    onChange("movieId", movieId);

    setMovieData((pre: any) => ({
      ...pre,
      showTimes: movie?.slots.map((slot: any) => ({
        label: slot.starttime,
        value: slot.starttime
      })) ?? []
    }));

    return movie?.movieNameEn;
  }
  useEffect(() => {
    async function getMovies() {

      const res: any = await authApi.get("/movie-ticket/movies");

      if (res?.success) {
        const idMap = res?.movies.map((i: any) => ({ label: i.movieNameEn, value: i._id }))

        setMovieData((pre: any) => {
          return {
            ...pre,
            movies: idMap,
            movieList: res?.data?.movies
          }
        });

        onChange("durationHi", res?.movies[0].durationHi);
        onChange("durationEn", res?.movies[0].durationEn);
        onChange("movieNameHi", res?.movies[0].movieNameHi);
        onChange("movieNameEn", res?.movies[0].movieNameEn);

        getShowTimesForMovie(res?.movies[0]._id, res?.movies);
      }

    };

    getMovies();
  }, []);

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
            value={formData.noOfPersons}
            onChange={(e) => onChange("noOfPersons", Math.min(4, Math.max(1, Number(e.target.value))))}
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
            title="option disabled because, currently only one show time is available"
            className={inputClass}
            value={movieData?.showTimes[0].value ?? ""}
            disabled={movieData?.showTimes?.length === 1}
            onChange={(e) => onChange("showTime", e.target.value)}
          >
            <option value="">— Select —</option>
            {movieData?.showTimes?.map((t, i) => (  
              <option key={i} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Movie</label>
          <select title="option disabled because, currently only one movie is available"
            className={inputClass} 
            value={movieData?.movies[0].value ?? ""}
            disabled={movieData?.movies?.length === 1}
            onChange={(e) => { getShowTimesForMovie(e.target.value, movieData?.movieList) }}
          >
            <option value="">— Select —</option>
            {movieData?.movies.map((m, i) => (
              <option key={i} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

function SeatSelector({
  formData,
  bookedSeats,
  seatStructure,
  onSeatClick,
}: {
  formData: IFormData;
  bookedSeats: string[];
  seatStructure?: string[][];
  onSeatClick: (seat: string) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      {formData.seatSelectionError && (
        <p className="text-red-400 text-sm font-medium mb-1">
          Please select at least {formData.noOfPersons} seat(s).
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
        {seatStructure?.map((row, ri) => (
          <div key={ri} className="flex gap-1.5 items-center">
            {row.map((seat, si) =>
              seat === "$" ? (
                <div key={si} className="w-5" />
              ) : (
                <button
                  key={si}
                  disabled={bookedSeats.includes(seat)}
                  onClick={() => onSeatClick(seat)}
                  className={`w-9 h-9 rounded text-xs font-bold border transition-all duration-150
                    ${bookedSeats.includes(seat)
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

function Ticket({ formData, ref }: { formData: IFormData; ref: any }) {

  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-md bg-white  overflow-hidden ">
        {/* Top accent */}
        <div className="h-1.5 " />

        <div className="h-100 overflow-y-scroll ">
          <TicketDesign ticketRef={ref} params={formData} />

        </div>
        {/* Bottom accent */}
        <div className="h-1 " />
      </div>
    </div>
  );
}

interface IMovie {
  movies: { label: string, value: string }[]
  showTimes: { label: string, value: string }[]

  movieList: any[]
}