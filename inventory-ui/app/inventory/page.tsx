"use client";

import { columns } from "./components/columns";
import { DataTable } from "./components/data-table";
import { LoadingState } from "./components/loading-state";
import { ErrorState } from "./components/error-state";
import { useEffect } from "react";
import { useInventoryStore } from "../../lib/inventory-store";

export default function HomePage() {
  const { items, loading, error, fetchInventory } = useInventoryStore();

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  // Only show the loading panel on the first load. Refetches after an add,
  // edit or delete keep the table on screen instead of flashing it away.
  const firstLoad = loading && items.length === 0;

  return (
    <div className="container mx-auto py-8">
      {error ? (
        <ErrorState message={error} onRetry={fetchInventory} />
      ) : firstLoad ? (
        <LoadingState />
      ) : (
        <DataTable columns={columns} data={items} />
      )}
    </div>
  );
}
