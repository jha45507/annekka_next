import { IBookingDetails } from "@/type/BookingDetails";
import { create } from "zustand";

const today = new Date();
const checkOutDate = new Date(today);
checkOutDate.setDate(today.getDate() + 1);



interface BookingStore {
  bookingDetails: IBookingDetails;

  setBookingDetails: (
    bookingDetails:
      | IBookingDetails
      | ((prev: IBookingDetails) => IBookingDetails)
  ) => void;

  updateBookingDetails: (
    updates: Partial<IBookingDetails>
  ) => void;

  resetBookingDetails: () => void;
}

const initialState: IBookingDetails = {
  noOfAdults: 0,
  noOfRooms: 0,
  checkInDate: today,
  checkOutDate,
  children: 0,
  childrenAge: [],
};

export const useBookingStore = create<BookingStore>((set) => ({
  bookingDetails: initialState,

  setBookingDetails: (bookingDetails) =>
    set((state) => ({
      bookingDetails:
        typeof bookingDetails === "function"
          ? bookingDetails(state.bookingDetails)
          : bookingDetails,
    })),

  updateBookingDetails: (updates) =>
    set((state) => ({
      bookingDetails: {
        ...state.bookingDetails,
        ...updates,
      },
    })),

  resetBookingDetails: () =>
    set({
      bookingDetails: initialState,
    }),
}));