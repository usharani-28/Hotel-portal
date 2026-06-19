import Navbar from "../../components/Navbar";
import { useState } from "react";
import BackButton from "../../components/BackButton";

function ManageRooms() {
  const [rooms] = useState([
    {
      id: 1,
      roomNo: "101",
      type: "Deluxe",
      price: 2500,
      status: "Available"
    },
    {
      id: 2,
      roomNo: "102",
      type: "AC",
      price: 3500,
      status: "Occupied"
    }
  ]);

  return (
    <>
      <Navbar title="Rooms Console" />

      <div className="container mt-4">
        <BackButton />

        <div className="card shadow mb-4">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <h4 className="mb-0 fw-bold">Room Inventory</h4>
            <span className="badge bg-light text-primary fw-bold">{rooms.length} Active Rooms</span>
          </div>

          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Room No</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr key={room.id}>
                      <td className="fw-semibold text-muted">{room.id}</td>
                      <td className="fw-bold text-white">🚪 {room.roomNo}</td>
                      <td>{room.type}</td>
                      <td className="fw-bold text-info">₹ {room.price} / night</td>
                      <td>
                        <span 
                          className="badge px-3 py-2 text-uppercase" 
                          style={{ 
                            background: room.status === "Available" ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                            border: room.status === "Available" ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(245, 158, 11, 0.3)',
                            color: room.status === "Available" ? '#34d399' : '#fbbf24',
                            fontSize: '0.75rem',
                            fontWeight: '600'
                          }}
                        >
                          {room.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}

export default ManageRooms;