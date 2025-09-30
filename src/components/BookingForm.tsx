import React, { useState } from "react";
import "./BookingForm.css";

export default function BookingForm() {
  const [facility, setFacility] = useState("");
  const [date, setDate] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    alert(`Booking created: ${facility} on ${date}`);
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h2 className="form-title">New Booking</h2>
      <input
        className="form-input"
        placeholder="Facility"
        value={facility}
        onChange={(e) => setFacility(e.target.value)}
      />
      <input
        className="form-input"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button className="form-btn" type="submit">
        Save
      </button>
    </form>
  );
}
