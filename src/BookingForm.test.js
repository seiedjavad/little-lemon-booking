import { render, screen } from "@testing-library/react";
import BookingForm from "./components/BookingForm";

test("renders booking form heading", () => {
  render(<BookingForm availableTimes={[]} updateTimes={()=>{}}/>);
  const label = screen.getByText("Choose date");
  expect(label).toBeInTheDocument();
});
