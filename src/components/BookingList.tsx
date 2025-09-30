import React from "react";
import "./BookingList.css";

export default function BookingList() {
  const bookings = [
    { id: 1, facility: "Conference Room A", date: "2025-10-05" },
    { id: 2, facility: "Projector", date: "2025-10-07" },
  ];

  return (
    <div className="list-card">
      <h2 className="list-title">Bookings</h2>
      <ul className="list">
        {bookings.map((b) => (
          <li key={b.id} className="list-item">
            {b.facility} — {b.date}
          </li>
        ))}
      </ul>
    </div>
  );
}
