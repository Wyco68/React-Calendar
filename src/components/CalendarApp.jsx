//Hooks
import { useState, createContext, useContext } from "react";

//Components
import Days from "./Days";
import Events from "./Events";
import Navbar from "./Navbar";

// life is easier with giving less props
const AppContext = createContext();
export function useApp() {
  return useContext(AppContext);
}

// Define basic characters of a calendar
const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthsOfYear = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const CalendarApp = () => {
  //set data
  const currentDate = new Date();
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  return (
    <AppContext.Provider
      value={{
        daysOfWeek,
        monthsOfYear,
        currentDate,
        currentMonth,
        setCurrentMonth,
        currentYear,
        setCurrentYear,
        daysInMonth,
        firstDayOfMonth,
      }}
    >
      <div className="row">
        <div className="col-md-6">
          <Navbar />
          <Days />
        </div>
        <div className="col-md-6">
          <Events />
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default CalendarApp;
