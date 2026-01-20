import { IBookingDetails } from '@/type/BookingDetails';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';




type BookingStore = {
  bookingDetails: IBookingDetails | null;
  setBookingDetails: (data: IBookingDetails) => void;
  clearBookingDetails: () => void;
};

export const useBookingStore = create<BookingStore>((set) => ({
  bookingDetails: null,

  setBookingDetails: (data) =>
    set({
      bookingDetails: data,
    }),

  clearBookingDetails: () =>
    set({
      bookingDetails: null,
    }),
}));
