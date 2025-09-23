import { useApp } from "./CalendarApp";

const EventHandler = () => {
  const {
    showEventPopup,
    setShowEventPopup,
    handleEventSubmit,
    eventTime,
    setEventTime,
    eventText,
    setEventText,
    editingEvent,
  } = useApp();
  if (!showEventPopup) return null;

  return (
    <div className="card bg-transparent shadow-lg p-3">
      <button
        type="button"
        className="btn-close btn-close-white position-absolute top-0 end-0 me-3"
        aria-label="Close"
        onClick={() => setShowEventPopup(false)}
      ></button>
      <div className="mb-3">
        <div className="d-flex gap-2 mt-3">
          <div className="bg-success px-3 text-white fw-bold align-content-center border border-dark">
            Time
          </div>
          <input
            type="number"
            className="form-control bg-secondary border-dark"
            placeholder="HH"
            min={0}
            max={24}
            value={eventTime.hours}
            onChange={(e) =>
              setEventTime({ ...eventTime, hours: e.target.value })
            }
          />
          <input
            type="number"
            className="form-control bg-secondary border-dark"
            placeholder="MM"
            min={0}
            max={60}
            value={eventTime.minutes}
            onChange={(e) =>
              setEventTime({ ...eventTime, minutes: e.target.value })
            }
          />
        </div>
      </div>
      <textarea
        className="form-control bg-secondary border-dark mb-3"
        placeholder="Enter Event Text (Maximum 60 Characters)"
        maxLength={60}
        rows={3}
        value={eventText}
        onChange={(e) => {
          if (e.target.value.length <= 60) {
            setEventText(e.target.value);
          }
        }}
      ></textarea>
      <button
        className="btn w-100 fw-bold text-white bg-primary"
        onClick={handleEventSubmit}
      >
        {editingEvent ? "Update Event" : "Add Event"}
      </button>
    </div>
  );
};

export default EventHandler;
