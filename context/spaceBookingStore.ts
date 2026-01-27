import { create } from 'zustand';

type SpaceBookingStore = {
  spaceBookingDetails: any | null;
  setSpaceBookingDetails: (data: any) => void;
  clearSpaceBookingDetails: () => void;
};

export const useSpaceBookingStore = create<SpaceBookingStore>((set) => ({
  spaceBookingDetails: null,

  setSpaceBookingDetails: (data) =>
    set({
      spaceBookingDetails: data,
    }),

  clearSpaceBookingDetails: () =>
    set({
      spaceBookingDetails: null,
    }),
}));
