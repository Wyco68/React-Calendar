import { useApp } from "./CalendarApp";

const WeekView = () => {
  const { events } = useApp();

  // Get next 7 days starting from today
  const getWeekDays = () => {
    const today = new Date();
    const week = [];

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      week.push(date);
    }
    return week;
  };

  // Format date to display
  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  // Filter events for specific date
  const getEventsForDate = (date) => {
    return events.filter((event) => {
      const eventDate = new Date(event.date);
      return (
        eventDate.getDate() === date.getDate() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getFullYear() === date.getFullYear()
      );
    });
  };
 // comment const weekDays = getWeekDays();

  return (
    <div className="mb-4">
      <h4 className="mb-3">ToDo for 7 days</h4>
      <div className="row g-3">
        {weekDays.map((date, index) => (
          <div key={index} className="col-md-6">
            <div className="card shadow-lg h-100 border-0">
              <div className="card-header bg-secondary text-white">
                <p>{formatDate(date)}</p>
              </div>
              <div className="card-body bg-dark text-white">
                {getEventsForDate(date).length > 0 ? (
                  getEventsForDate(date)
                    .sort((a, b) => {
                      // sorting function before displaying todos
                      const baseDate = date.toISOString().split("T")[0];
                      return (
                        new Date(`${baseDate}T${a.time}`) -
                        new Date(`${baseDate}T${b.time}`)
                      );
                    })
                    .map((event, idx) => (
                      <div key={idx} className="mb-2">
                        <small className="text-warning">{event.time}</small>
                        <div>{event.text}</div>
                      </div>
                    ))
                ) : (
                  <small className="text-white">No appointments</small>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeekView;
