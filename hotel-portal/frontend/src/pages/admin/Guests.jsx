import { useState } from "react";
import Navbar from "../../components/Navbar";
import BackButton from "../../components/BackButton";
import { useGuests } from "../../services/useLocalStore";

function Guests() {
  // useGuests() auto-refreshes when guest portal adds a new booking
  const [guests] = useGuests();
  const [search, setSearch] = useState("");

  const filteredGuests = guests.filter((guest) =>
    guest.guest_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar title="Guests Directory" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4">
          <div className="card-header bg-info text-white d-flex align-items-center justify-content-between">
            <h4 className="mb-0 fw-bold">Registered Guests</h4>
            <span className="badge bg-light text-dark fw-bold">
              {filteredGuests.length} Total
            </span>
          </div>

          <div className="card-body">
            <div className="mb-4 position-relative">
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Search Guests by Name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingLeft: "2.5rem" }}
              />
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Guest Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGuests.length > 0 ? (
                    filteredGuests.map((guest, index) => (
                      <tr key={guest.id}>
                        <td className="fw-semibold text-muted">{index + 1}</td>
                        <td className="fw-bold text-white">{guest.guest_name}</td>
                        <td>{guest.phone}</td>
                        <td>{guest.email}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center text-danger py-4">
                        No Guests Found matching &quot;{search}&quot;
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

export default Guests;