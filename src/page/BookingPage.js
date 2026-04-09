import { useState } from "react";
import BookingForm from "../components/BookingForm";
import { fetchAPI } from "../api";

function BookingPage() {

  const [availableTimes, setAvailableTimes] = useState(fetchAPI(new Date()));

  const updateTimes = (date) => {
    const times = fetchAPI(date);
    setAvailableTimes(times);
  };

  return (
    <main>
      <h2>Reserve a Table</h2>
      <BookingForm availableTimes={availableTimes} updateTimes={updateTimes}/>
    </main>
  );
}

export default BookingPage;
