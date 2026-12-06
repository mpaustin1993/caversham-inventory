import { create } from "zustand";
import { getInventory } from "./api";

interface InventoryItem {
  id: number;
  item_name: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  expiration_date: string;
  restock_threshold: number;
  note?: string;
}

interface InventoryStore {
  items: InventoryItem[];
  loading: boolean;
  error: string | null;
  fetchInventory: () => Promise<void>;
}

export const useInventoryStore = create<InventoryStore>((set) => ({
  items: [],
  // Start true: the page fetches on mount, so this avoids a flash of the
  // empty "No results." table before the first request starts.
  loading: true,
  error: null,
  fetchInventory: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getInventory();
      set({ items: data, loading: false });
    } catch (err) {
      console.error("Error fetching inventory:", err);
      set({
        error:
          "The server didn't respond. If it was idle, it may still be starting up, so try again in a moment.",
        loading: false,
      });
    }
  },
}));
