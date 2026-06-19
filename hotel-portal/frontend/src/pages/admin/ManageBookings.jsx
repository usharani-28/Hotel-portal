import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useCheckins } from "../../services/useLocalStore";
import { deleteCheckin } from "../../services/localStore";
import { Link } from "react-router-dom";

function ManageBookings() {
  // useCheckins() auto-refreshes when guest portal adds/checks-out a booking
  const [bookings] = useCheckins();

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this booking?");
    if (!confirmDelete) return;

    try {
      const deleted = await deleteCheckin(id);
      if (deleted) {
        alert("✅ Booking Deleted Successfully");
        // No manual refresh needed — deleteCheckin broadcasts hotelDataChanged
      } else {
        alert("❌ Booking not found.");
      }
    } catch (error) {
      console.error(error);
      alert("❌ Delete failed.");
    }
  };

  return (
    <>
      <Navbar title="Reservations Control" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h4 className="mb-0 fw-bold">Manage Hotel Bookings</h4>
            <span className="badge bg-light text-primary fw-bold">
              {bookings.length} Booked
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
                        <td style={{ whiteSpace: "nowrap" }}>
                          <Link
                            to={`/admin/invoice/${booking.id}`}
                            className="btn btn-success btn-sm me-2"
                            style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                          >
                            🧾 Invoice
                          </Link>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(booking.id)}
                            style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                          >
                            🗑️ Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center py-4">
                        No Bookings Found
                      </td>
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

export default ManageBookings;