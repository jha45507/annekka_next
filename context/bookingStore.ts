import { IBookingDetails } from '@/type/BookingDetails';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';




type BookingStore = {
  bookingDetails: IBookingDetails;
  setBookingDetails: (data: IBookingDetails) => void;
  clearBookingDetails: () => void;
};

const today = new Date();
  today.setHours(12, 0, 0, 0); // Set check-in time to today 12 PM

  const checkOutDate = new Date(today);
  checkOutDate.setDate(checkOutDate.getDate() + 1); 

const initialState: IBookingDetails = {
  noOfAdults: 2,
  noOfRooms: 1,
  checkInDate: today,
  checkOutDate,
  children: 0,
  childrenAge: [],
}

export const useBookingStore = create<BookingStore>((set) => ({
  bookingDetails:initialState,

  setBookingDetails: (data) =>
    set({
      bookingDetails: data,
    }),

  clearBookingDetails: () =>
    set({
      bookingDetails: initialState,
    }),
}));
