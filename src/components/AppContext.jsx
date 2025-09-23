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

  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("appointments")) || []
  );
  const [eventTime, setEventTime] = useState({ hours: "00", minutes: "00" });
  const [eventText, setEventText] = useState("");
  const [editingEvent, setEditingEvent] = useState(null);

  //Days event
  const handlePopup = (day) => {
    const clickedDate = new Date(currentYear, currentMonth, day);
    if (clickedDate >= currentDate || isSameDay(clickedDate, currentDate)) {
      setSelectedDate(clickedDate);
      setShowEventPopup(true);
      setEventTime({ hours: "00", minutes: "00" });
      setEventText("");
      setEditingEvent(null);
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
      id: editingEvent
        ? editingEvent.id
        : `${selectedDate.getFullYear()}${selectedDate.getMonth()}${selectedDate.getDate()}-${
            events.length
          }`,
      date: selectedDate,
      time: `${eventTime.hours.padStart(2, "0")}:${eventTime.minutes.padStart(
        2,
        "0"
      )}`,
      text: eventText,
    };

    //update event
    let updatedEvents = [...events];
    if (editingEvent) {
      updatedEvents = updatedEvents.map((event) =>
        event.id === editingEvent.id ? newEvent : event
      );
    } else {
      updatedEvents.push(newEvent);
    }
    updatedEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    // add to local storage
    setEvents(updatedEvents);
    localStorage.setItem("appointments", JSON.stringify(updatedEvents));

    //reset the form
    setEventTime({ hours: "00", minutes: "00" });
    setEventText("");
    setShowEventPopup(false);
    setEditingEvent(null);
  };

  const handleEditEvent = (event) => {
    setSelectedDate(new Date(event.date));
    setEventTime({
      hours: event.time.split(":")[0],
      minutes: event.time.split(":")[1],
    });
    setEventText(event.text);
    setEditingEvent(event);
    setShowEventPopup(true);
  };

  // event delete
  const handleDeleteEvent = (eventId) => {
    const updatedEvents = events.filter((event) => event.id != eventId);

    setEvents(updatedEvents);
    localStorage.setItem("appointments", JSON.stringify(updatedEvents));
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
        handleEditEvent,
        handleDeleteEvent,
        events,
        setEvents,
        eventTime,
        setEventTime,
        eventText,
        setEventText,
        editingEvent,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export const AppContext = createContext();
