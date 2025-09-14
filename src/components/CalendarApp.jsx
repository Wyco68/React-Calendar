//Hooks
import { useState, createContext, useContext } from "react";

//Components
import Days from "./Days";
import Events from "./Events";
import Navbar from "./Navbar";
import EventHandler from "./EventHandler";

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

  const [selectedDate, setSelectedDate] = useState(currentDate);
  const [showEventPopup, setShowEventPopup] = useState(false);

  const [events, setEvents] = useState([]);
  const [eventTime, setEventTime] = useState({ hours: "00", minutes: "00" });
  const [eventText, setEventText] = useState("");

  //Days event
  const handlePopup = (day) => {
    const clickedDate = new Date(currentYear, currentMonth, day);
    if (clickedDate >= currentDate || isSameDay(clickedDate, currentDate)) {
      setSelectedDate(clickedDate);
      setShowEventPopup(true);
      setEventTime({ hours: "00", minutes: "00" });
      setEventText("");
    }
  };
  const isSameDay = (date1, date2) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  // Event add
  const handleEventSubmit = () => {
    const newEvent = {
      date: selectedDate,
      time: `${eventTime.hours.padStart(2, "0")} : ${eventTime.minutes.padStart(
        2,
        "0"
      )}`,
      text: eventText,
    };
    setEvents([...events, newEvent]);
    setEventTime({ hours: "00", minutes: "00" });
    setEventText("");
    setShowEventPopup(false);
  };

  return (
    <AppContext.Provider
      value={{
        //sadly a lot of values TT
        daysOfWeek,
        monthsOfYear,
        currentDate,
        currentMonth,
        setCurrentMonth,
        currentYear,
        setCurrentYear,
        daysInMonth,
        firstDayOfMonth,
        handlePopup,
        setShowEventPopup,
        handleEventSubmit,
        events,
        eventTime,
        setEventTime,
        eventText,
        setEventText,
      }}
    >
      <div className="row">
        <div className="col-md-6">
          <Navbar />
          {showEventPopup ? <EventHandler /> : <Days />}
        </div>
        <div className="col-md-6">
          <Events />
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default CalendarApp;
