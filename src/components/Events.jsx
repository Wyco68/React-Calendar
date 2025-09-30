import { useApp } from "./CalendarApp";

const Events = () => {
  const { monthsOfYear, events, handleEditEvent, handleDeleteEvent } = useApp();

  if (!events || events.length === 0) {
    return (
      <div className="container mt-4">
        <h3 className="mb-3">Appointments</h3>
        <div className="text-center py-5 text-muted bg-light rounded">
          <i className="bx bx-calendar-event fs-1 d-block mb-2"></i>
          No appointments scheduled.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Appointments</h3>

      <div className="row">
        {events.map((e) => {
          const dateObj = new Date(e.date);
          return (
            <div key={e.id} className="col-12 col-md-6 mb-3">
              <div
                className="d-flex align-items-center justify-content-between p-4 rounded bg-primary text-white"
                draggable
                onDragStart={(ev) => {
                  ev.dataTransfer.setData("eventId", e.id);
                }}
              >
                <div>
                  <div className="fw-bold">
                    {monthsOfYear[dateObj.getMonth()]} {dateObj.getDate()}{" "}
                    {dateObj.getFullYear()}
                  </div>
                  <div className="small">{e.time}</div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="fw-bold">{e.text}</span>
                  <button className="btn btn-sm btn-light rounded-circle">
                    <i
                      className="bx bxs-edit-alt"
                      onClick={() => handleEditEvent(e)}
                    ></i>
                  </button>
                  <button className="btn btn-sm btn-light rounded-circle">
                    <i
                      className="bx bxs-message-alt-x"
                      onClick={() => handleDeleteEvent(e.id)}
                    ></i>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Events;
