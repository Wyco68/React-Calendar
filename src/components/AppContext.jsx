import { useState, useEffect, createContext } from "react";
import {
  subscribeEvents,
  addEvent,
  updateEvent,
  deleteEvent,
} from "../../fetcher";

export const AppProvider = (props) => {
  // Calendar basics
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

  // firebase events state
  const [events, setEvents] = useState([]);
  const [eventTime, setEventTime] = useState({ hours: "00", minutes: "00" });
  const [eventText, setEventText] = useState("");
  const [editingEvent, setEditingEvent] = useState(null);

  // fetch data from firebase
  useEffect(() => {
    const unsubscribe = subscribeEvents(setEvents);
    return () => unsubscribe();
  }, []);

  // Days event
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

  // Add or update event in Firestore
  const handleEventSubmit = async (e) => {
    e.preventDefault();
    const newEvent = {
      date: selectedDate.toISOString(),
      time: `${eventTime.hours.padStart(2, "0")}:${eventTime.minutes.padStart(
        2,
        "0"
      )}`,
      text: eventText,
    };

    if (editingEvent) {
      // Update event
      await updateEvent(editingEvent.id, newEvent);
    } else {
      // Add new event
      await addEvent(newEvent);
    }

    // Reset form
    setEventTime({ hours: "00", minutes: "00" });
    setEventText("");
    setShowEventPopup(false);
    setEditingEvent(null);
  };

  // Edit event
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

  // Delete event from Firestore
  const handleDeleteEvent = async (eventId) => {
    await deleteEvent(eventId);
  };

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
        setEditingEvent,
        selectedDate,
        setSelectedDate,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export const AppContext = createContext();
