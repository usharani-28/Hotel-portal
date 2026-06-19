import { useState } from "react";
import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useCheckins } from "../../services/useLocalStore";
import { checkoutCheckin } from "../../services/localStore";

function CheckOut() {
  const [bookings] = useCheckins();

  // Inline confirmation state: which booking ID is pending confirmation
  const [confirmId, setConfirmId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: "success" | "error", message }

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const handleCheckoutConfirmed = async () => {
    if (!confirmId) return;
    setLoading(true);
    try {
      const updated = await checkoutCheckin(confirmId);
      if (updated) {
        showToast("success", `✅ ${updated.guest_name} has been checked out successfully.`);
      } else {
        showToast("error", "❌ Booking not found.");
      }
    } catch (error) {
      console.error(error);
      showToast("error", "❌ Checkout failed. Please try again.");
    } finally {
      setLoading(false);
      setConfirmId(null);
    }
  };

  const pendingBooking = bookings.find((b) => b.id === confirmId);

  return (
    <>
      <Navbar title="Check-Out Desk (Admin)" />

      <div className="container mt-4">
        <BackButton />

        {/* Toast notification */}
        {toast && (
          <div
            className={`alert ${toast.type === "success" ? "alert-success" : "alert-danger"} d-flex align-items-center mb-3`}
            role="alert"
            style={{
              borderRadius: "10px",
              fontWeight: "600",
              fontSize: "0.95rem",
            }}
          >
            {toast.message}
          </div>
        )}

        {/* Inline confirmation banner */}
        {confirmId && pendingBooking && (
          <div
            className="alert alert-warning d-flex justify-content-between align-items-center mb-3"
            role="alert"
            style={{ borderRadius: "10px", fontWeight: "600" }}
          >
            <span>
              ⚠️ Confirm check-out for <strong>{pendingBooking.guest_name}</strong> (Room {pendingBooking.room_no})?
            </span>
            <div className="d-flex gap-2">
              <button
                className="btn btn-success btn-sm"
                onClick={handleCheckoutConfirmed}
                disabled={loading}
              >
                {loading ? "Processing..." : "✅ Yes, Check Out"}
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setConfirmId(null)}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="card shadow mb-4">
          <div className="card-header bg-danger text-white">
            <h4 className="mb-0 fw-bold">Guest Departure List</h4>
          </div>

          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Guest Name</th>
                    <th>Room No</th>
                    <th>Check-In</th>
                    <th>Check-Out</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length > 0 ? (
                    bookings.map((booking, index) => (
                      <tr key={booking.id}>
                        <td className="fw-semibold text-muted">{index + 1}</td>
                        <td className="fw-bold text-white">{booking.guest_name}</td>
                        <td>
                          <span className="badge bg-secondary px-2 py-1" style={{ fontSize: "0.85rem" }}>
                            🚪 {booking.room_no}
                          </span>
                        </td>
                        <td>{new Date(booking.checkin_date).toLocaleDateString()}</td>
                        <td>{new Date(booking.checkout_date).toLocaleDateString()}</td>
                        <td>
                          <span
                            className="badge px-3 py-2 text-uppercase"
                            style={{
                              background: booking.status === "Checked-Out"
                                ? "rgba(239,68,68,0.15)" : "rgba(59,130,246,0.15)",
                              border: booking.status === "Checked-Out"
                                ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(59,130,246,0.3)",
                              color: booking.status === "Checked-Out" ? "#fca5a5" : "#93c5fd",
                              fontSize: "0.75rem",
                              fontWeight: "600",
                            }}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          {booking.status === "Checked-Out" ? (
                            <span
                              className="badge px-3 py-2"
                              style={{
                                background: "rgba(100,100,100,0.2)",
                                color: "#888",
                                fontSize: "0.8rem",
                              }}
                            >
                              ✔ Done
                            </span>
                          ) : (
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => setConfirmId(booking.id)}
                              disabled={confirmId === booking.id && loading}
                              style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                            >
                              🚪 Check Out
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center py-4">No Guests Found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CheckOut;
