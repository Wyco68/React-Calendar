import Days from "./Days";
import Events from "./Events";
import Navbar from "./Navbar";

const CalendarApp = () => {
  return (
    <div className="container-fluid bg-dark text-white min-vh-100 p-4">
      <div className="container p-5">
        <Navbar />
        <Days />
      </div>
      <div className="container">
        <Events />
      </div>
    </div>
  );
};

export default CalendarApp;
