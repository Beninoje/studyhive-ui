// lib/stores/useHiveStore.ts
import { create } from "zustand"
import { Hive } from "@prisma/client"

interface HiveStore {
  activeHive: Hive | null
  setActiveHive: (hive: Hive) => void
}

export const useHiveStore = create<HiveStore>((set) => ({
  activeHive: null,
  setActiveHive: (hive) => set({ activeHive: hive }),
}))
