import React from "react";
import BookingList from "./components/BookingList";
import BookingForm from "./components/BookingForm";
export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <h3>booking-app (standalone)</h3>
      <BookingList />
      <hr />
      <BookingForm />
    </div>
  );
}
