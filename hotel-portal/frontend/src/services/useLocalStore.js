import { useState, useEffect, useCallback } from "react";
import API from "./api";

// CustomEvent for triggering state refreshes across components in the same tab
const DATA_CHANGE_EVENT = "hotelDataChanged";
// localStorage tick key to trigger state refreshes in other tabs
const CROSS_TAB_TICK_KEY = "hotel_data_tick";

/**
 * Dispatches an event locally and updates a localStorage tick to notify other tabs
 * that database state has changed, triggering components to refetch.
 */
export function broadcastDataChange() {
  window.dispatchEvent(new CustomEvent(DATA_CHANGE_EVENT));
  try {
    localStorage.setItem(CROSS_TAB_TICK_KEY, Date.now().toString());
  } catch (e) {
    console.error("Failed to write sync tick:", e);
  }
}

/**
 * Shared hook logic to subscribe to change broadcasts and fetch data.
 */
function useSyncedValue(fetcher, initialValue) {
  const [value, setValue] = useState(initialValue);

  const refresh = useCallback(async () => {
    const data = await fetcher();
    if (data !== undefined) {
      setValue(data);
    }
  }, [fetcher]);

  useEffect(() => {
    refresh();

    // Trigger refresh on local data changes
    window.addEventListener(DATA_CHANGE_EVENT, refresh);
    // Trigger refresh on other-tab data changes
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(DATA_CHANGE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  return [value, refresh];
}

/** Returns live checkins array, auto-refreshed on any change */
export function useCheckins() {
  const fetcher = useCallback(async () => {
    try {
      const res = await API.get("/checkins");
      if (res.data && res.data.success) {
        return res.data.data;
      }
    } catch (err) {
      console.error("Error fetching checkins:", err);
    }
    return undefined;
  }, []);

  return useSyncedValue(fetcher, []);
}

/** Returns live guest list, auto-refreshed on any change */
export function useGuests() {
  const fetcher = useCallback(async () => {
    try {
      const res = await API.get("/guests");
      if (res.data && res.data.success) {
        return res.data.data;
      }
    } catch (err) {
      console.error("Error fetching guests:", err);
    }
    return undefined;
  }, []);

  return useSyncedValue(fetcher, []);
}

/** Returns live stats object, auto-refreshed on any change */
export function useStats() {
  const fetcher = useCallback(async () => {
    try {
      const res = await API.get("/checkins");
      if (res.data && res.data.success) {
        const checkins = res.data.data;
        const count = checkins.length;
        return {
          bookings: count,
          guests: count,
          activeStays: checkins.filter((c) => c.status === "Checked-In").length,
          checkedOut: checkins.filter((c) => c.status === "Checked-Out").length,
        };
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
    return undefined;
  }, []);

  return useSyncedValue(fetcher, { bookings: 0, guests: 0, activeStays: 0, checkedOut: 0 });
}
