// store -> custom hook in zustand

import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

import { IHabbitState } from "@/interface/interface";

const useHabbitStore = create<IHabbitState>()(
  devtools(
    persist(
      (set, get) => {
        return {
          habbits: [],
          addHabbit: (name, frequency) =>
            set((state) => {
              return {
                ...state,
                habbits: [
                  ...state.habbits,
                  {
                    id: crypto.randomUUID(),
                    name,
                    frequency,
                    completedDates: [],
                    createdAt: new Date().toISOString(),
                  },
                ],
              };
            }),
          deleteHabbit: (id) =>
            set((state) => {
              return {
                ...state,
                habbits: state.habbits.filter((h) => h.id !== id),
              };
            }),
          fetchHabbits: async () => {
            await new Promise((resolve) => setTimeout(resolve, 5000));
            set((state) => {
              return {
                ...state,
                habbits: [...state.habbits], // add data coming from API
              }
            })
          }
        };
      },
      { name: "habbit", storage: createJSONStorage(() => localStorage) },
    ),
  ),
);

export default useHabbitStore;
