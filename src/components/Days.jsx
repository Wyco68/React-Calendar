import { useApp } from "./CalendarApp";
import EventHandler from "./EventHandler";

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
  } = useApp();

  // Check if a day is today
  const isToday = (day) => {
    return (
      day + 1 === currentDate.getDate() &&
      currentMonth === currentDate.getMonth() &&
      currentYear === currentDate.getFullYear()
    );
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
              {[...Array(daysInMonth).keys()].map((day) => (
                <button
                  key={day + 1}
                  className={`text-center btn align-content-center position-relative ${
                    isToday(day) ? "btn-warning text-dark fw-bold" : "btn-dark"
                  }`}
                  style={{ width: "14.28%", height: "70px", padding: "5px" }}
                  onClick={() => handlePopup(day + 1)}
                >
                  {day + 1}
                </button>
              ))}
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
