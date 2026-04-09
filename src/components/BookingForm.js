import { useState } from "react";
import { submitAPI } from "../api";
import { useNavigate } from "react-router-dom";

function BookingForm({ availableTimes, updateTimes }) {

  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      date,
      time,
      guests,
      occasion
    };

    if(submitAPI(formData)){
      navigate("/confirmed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <label htmlFor="date">Choose date</label>
      <input
        id="date"
        type="date"
        value={date}
        onChange={(e)=>{
          setDate(e.target.value)
          updateTimes(e.target.value)
        }}
        required
      />

      <label htmlFor="time">Choose time</label>
      <select
        id="time"
        value={time}
        onChange={(e)=>setTime(e.target.value)}
      >
        {availableTimes.map((time)=>(
          <option key={time}>{time}</option>
        ))}
      </select>

      <label htmlFor="guests">Number of guests</label>
      <input
        id="guests"
        type="number"
        min="1"
        max="10"
        value={guests}
        onChange={(e)=>setGuests(e.target.value)}
      />

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={occasion}
        onChange={(e)=>setOccasion(e.target.value)}
      >
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <button type="submit">Reserve</button>

    </form>
  );
}

export default BookingForm;
