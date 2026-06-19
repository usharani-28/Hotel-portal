import API from "./api";
import { broadcastDataChange } from "./useLocalStore";

/**
 * Create a new check-in via Backend API and broadcast the change.
 */
export async function createCheckin(data) {
  const res = await API.post("/checkins", data);
  broadcastDataChange();
  return { id: res.data.bookingId, ...data, status: "Checked-In" };
}

/**
 * Mark a booking as Checked-Out via Backend API and broadcast.
 */
export async function checkoutCheckin(id) {
  const res = await API.patch(`/checkins/${id}/checkout`);
  broadcastDataChange();
  return res.data.data;
}

/**
 * Delete a booking via Backend API and broadcast.
 */
export async function deleteCheckin(id) {
  await API.delete(`/checkins/${id}`);
  broadcastDataChange();
  return true;
}
