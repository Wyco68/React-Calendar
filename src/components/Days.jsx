import { useApp } from "./CalendarApp";
import EventHandler from "./EventHandler";
import { updateEvent } from "../../fetcher"; // Import updateEvent

const Days = () => {
  const {
    currentDate,
    currentMonth,
    currentYear,
    daysOfWeek,
    daysInMonth,
    firstDayOfMonth,
    showEventPopup,
    handlePopup,
    events,
  } = useApp();

  // Check if a day is today
  const isToday = (day) => {
    return (
      day + 1 === currentDate.getDate() &&
      currentMonth === currentDate.getMonth() &&
      currentYear === currentDate.getFullYear()
    );
  };

  // Check if a day is today or in the future
  const notPast = (day) => {
    const thisDay = new Date(currentYear, currentMonth, day + 1);
    return (
      thisDay >=
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate()
      )
    );
  };

  // Handle drop event
  const handleDropOnDay = async (ev, day) => {
    ev.preventDefault();
    if (!notPast(day - 1)) return; // Only allow drop on today/future
    const eventId = ev.dataTransfer.getData("eventId");
    if (!eventId) return;

    // Find the event to update
    const eventToUpdate = events.find((event) => event.id === eventId);
    if (!eventToUpdate) return;

    // Update the event in Firestore
    await updateEvent(eventId, {
      ...eventToUpdate,
      date: new Date(currentYear, currentMonth, day).toISOString(),
    });
  };

  return (
    <>
      <div className="container-fluid p-0">
        {/* WeekDays */}
        <div className="row g-0 text-center fw-bold border-bottom border-secondary mb-2">
          {daysOfWeek.map((day) => (
            <span key={day} className="col p-1">
              {day}
            </span>
          ))}
        </div>

        {/* Grid */}
        {!showEventPopup ? (
          <div className="row g-0">
            <div className="d-flex flex-wrap">
              {/* leave space for empty days at start or end of month */}
              {[...Array(firstDayOfMonth).keys()].map((_, index) => (
                <div
                  key={`empty-${index}`}
                  style={{ width: "14.28%", height: "70px" }}
                />
              ))}

              {/* Actual days current month has */}
              {[...Array(daysInMonth).keys()].map((day) => {
                const canDrop = notPast(day);
                return (
                  <button
                    key={day + 1}
                    className={`text-center btn align-content-center position-relative ${
                      isToday(day)
                        ? "btn-warning text-dark fw-bold"
                        : "btn-dark"
                    }`}
                    style={{
                      width: "14.28%",
                      height: "70px",
                      padding: "5px",
                      cursor: canDrop ? "pointer" : "not-allowed",
                      opacity: canDrop ? 1 : 0.5,
                    }}
                    onClick={() => handlePopup(day + 1)}
                    onDragOver={(ev) => {
                      if (canDrop) ev.preventDefault();
                    }}
                    onDrop={(ev) => handleDropOnDay(ev, day + 1)}
                  >
                    {day + 1}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <EventHandler />
        )}
      </div>
    </>
  );
};

export default Days;
