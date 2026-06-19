import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useCheckins } from "../../services/useLocalStore";
import { useParams } from "react-router-dom";

function Invoice() {
  const { id } = useParams();
  const [checkins] = useCheckins();

  // Find booking based on parameter ID or fallback to the latest booking
  let booking = null;
  if (id) {
    booking = checkins.find((c) => String(c.id) === String(id)) || null;
  } else {
    booking = checkins.length > 0 ? checkins[checkins.length - 1] : null;
  }

  const calculateDays = () => {
    if (!booking) return 0;
    const diff = (new Date(booking.checkout_date) - new Date(booking.checkin_date)) / (1000 * 60 * 60 * 24);
    return diff || 1;
  };

  const days     = calculateDays();
  const roomRate = 2000;
  const subtotal = days * roomRate;
  const gst      = subtotal * 0.18;
  const total    = subtotal + gst;

  return (
    <>
      <Navbar title="Folio Invoice (Admin)" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4" style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
            <h4 className="mb-0 fw-bold">Hotel Invoice</h4>
            <span className="badge bg-light text-success fw-bold">₹{total.toFixed(2)} Due</span>
          </div>

          <div className="card-body">
            {booking ? (
              <>
                <div className="d-flex justify-content-between align-items-start border-bottom pb-4 mb-4"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                  <div>
                    <h3 className="fw-bold text-white mb-1">✨ GRAND LUXE</h3>
                    <p className="text-muted small mb-0">Luxury Suites &amp; Residences</p>
                  </div>
                  <div className="text-end text-muted small">
                    <p className="mb-1">Invoice ID: #INV-{booking.id}</p>
                    <p className="mb-0">Date: {new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                <h5 className="mb-3 fw-bold text-white">Guest Details</h5>
                <table className="table table-bordered mb-4">
                  <tbody>
                    <tr><th className="w-25 text-muted">Guest Name</th><td className="text-white fw-bold">{booking.guest_name}</td></tr>
                    <tr><th className="text-muted">Email</th><td>{booking.email}</td></tr>
                    <tr><th className="text-muted">Phone</th><td>{booking.phone}</td></tr>
                    <tr><th className="text-muted">Room Assigned</th><td><span className="badge bg-secondary">🚪 Room {booking.room_no}</span></td></tr>
                    <tr>
                      <th className="text-muted">Stay Dates</th>
                      <td>{new Date(booking.checkin_date).toLocaleDateString()} to {new Date(booking.checkout_date).toLocaleDateString()}</td>
                    </tr>
                    <tr>
                      <th className="text-muted">Status</th>
                      <td>
                        <span className="badge text-uppercase"
                           style={{
                             background: booking.status === "Checked-Out" ? "rgba(239,68,68,0.15)" : "rgba(16,185,129,0.15)",
                             border: booking.status === "Checked-Out" ? "1px solid rgba(239,68,68,0.3)" : "1px solid rgba(16,185,129,0.3)",
                             color: booking.status === "Checked-Out" ? "#fca5a5" : "#34d399",
                           }}>
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <h5 className="mb-3 fw-bold text-white">Billing Breakdown</h5>
                <table className="table table-bordered mb-4">
                  <tbody>
                    <tr><th className="w-50 text-muted">Total Nights</th><td className="text-end text-white">{days} Night(s)</td></tr>
                    <tr><th className="text-muted">Room Rate (Deluxe Suite)</th><td className="text-end text-white">₹ 2,000.00 / night</td></tr>
                    <tr><th className="text-muted">Room Charge Subtotal</th><td className="text-end text-white">₹ {subtotal.toFixed(2)}</td></tr>
                    <tr><th className="text-muted">GST (18% Service Tax)</th><td className="text-end text-white">₹ {gst.toFixed(2)}</td></tr>
                    <tr style={{ background: "rgba(16,185,129,0.1)" }}>
                      <th className="fw-bold" style={{ color: "#34d399" }}>Total Amount Paid</th>
                      <th className="text-end fw-bold" style={{ color: "#34d399" }}>₹ {total.toFixed(2)}</th>
                    </tr>
                  </tbody>
                </table>

                <div className="text-end">
                  <button className="btn btn-primary px-4 py-2" onClick={() => window.print()}>
                    🖨️ Print Invoice
                  </button>
                </div>
              </>
            ) : (
              <h5 className="text-center py-4">No Booking Found — Please complete a Check-In first.</h5>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Invoice;
