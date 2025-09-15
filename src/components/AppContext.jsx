import { useState, useContext, createContext } from "react";

export const AppProvider = (props) => {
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
  //set data
  const currentDate = new Date();
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const [selectedDate, setSelectedDate] = useState(currentDate);
  const [showEventPopup, setShowEventPopup] = useState(false);

  const [events, setEvents] = useState(JSON.parse(localStorage.getItem("appointments")));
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
    } else {
      alert("You cannot add events to past dates.");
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
  const handleEventSubmit = (e) => {
    e.preventDefault();

    //add new Event
    const newEvent = {
      id: events.length,
      date: selectedDate,
      time: `${eventTime.hours.padStart(2, "0")} : ${eventTime.minutes.padStart(
        2,
        "0"
      )}`,
      text: eventText,
    };
    console.log(newEvent);

    // add to local storage
    setEvents((prevEvents) => [...prevEvents, newEvent]);
    const allEvents = events.map((event) => event);
    allEvents.push(newEvent);
    localStorage.setItem("appointments", JSON.stringify(allEvents));

    //reset the form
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
        showEventPopup,
        setShowEventPopup,
        handleEventSubmit,
        events,
        eventTime,
        setEventTime,
        eventText,
        setEventText,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export const AppContext = createContext();
