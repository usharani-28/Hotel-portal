import { useState } from "react";
import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { createCheckin } from "../../services/localStore";

function CheckIn() {
  const [formData, setFormData] = useState({
    guest_name: "",
    phone: "",
    email: "",
    room_no: "",
    checkin_date: "",
    checkout_date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const booking = await createCheckin(formData);
      alert(`✅ Booking Successful! Booking ID: ${booking.id}`);

      setFormData({
        guest_name: "",
        phone: "",
        email: "",
        room_no: "",
        checkin_date: "",
        checkout_date: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to Book Room");
    }
  };

  return (
    <>
      <Navbar title="Check-In Desk" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4" style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div className="card-header bg-success text-white">
            <h4 className="mb-0 fw-bold">🏨 Suite Booking Form</h4>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="fw-semibold">Guest Name</label>
                  <input
                    type="text"
                    name="guest_name"
                    className="form-control"
                    placeholder="Enter full name"
                    value={formData.guest_name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="fw-semibold">Contact Phone</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-8 mb-3">
                  <label className="fw-semibold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label className="fw-semibold">Room Number</label>
                  <input
                    type="text"
                    name="room_no"
                    className="form-control"
                    placeholder="e.g. 101"
                    value={formData.room_no}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-md-6 mb-3">
                  <label className="fw-semibold">Check-In Date</label>
                  <input
                    type="date"
                    name="checkin_date"
                    className="form-control"
                    value={formData.checkin_date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="fw-semibold">Check-Out Date</label>
                  <input
                    type="date"
                    name="checkout_date"
                    className="form-control"
                    value={formData.checkout_date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success w-100 py-3 fw-bold"
                style={{ borderRadius: "12px", fontSize: "1rem", letterSpacing: "0.05em" }}
              >
                Book Room
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default CheckIn;