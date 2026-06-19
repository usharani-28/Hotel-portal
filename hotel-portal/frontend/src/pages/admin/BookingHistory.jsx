import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useCheckins } from "../../services/useLocalStore";
import { Link } from "react-router-dom";

function BookingHistory() {
  // useCheckins() auto-refreshes when admin updates/deletes a booking
  const [bookings] = useCheckins();

  return (
    <>
      <Navbar title="Booking History (Admin)" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h4 className="mb-0 fw-bold">Booking History</h4>
            <span className="badge bg-light text-primary fw-bold">
              {bookings.length} Bookings
            </span>
          </div>

          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Guest Name</th>
                    <th>Phone</th>
                    <th>Email</th>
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
                        <td>{booking.phone}</td>
                        <td>{booking.email}</td>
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
                                ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
                              border: booking.status === "Checked-Out"
                                ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
                              color: booking.status === "Checked-Out" ? "#fca5a5" : "#34d399",
                              fontSize: "0.75rem",
                              fontWeight: "600",
                            }}
                          >
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/admin/invoice/${booking.id}`}
                            className="btn btn-outline-success btn-sm"
                            style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", whiteSpace: "nowrap" }}
                          >
                            🧾 View Invoice
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center py-4">No Bookings Found</td>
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

export default BookingHistory;
