import { useApp } from "./CalendarApp";

const Navbar = () => {
  const {
    currentMonth,
    setCurrentMonth,
    currentYear,
    setCurrentYear,
    monthsOfYear,
  } = useApp();

  const prev = () => {
    setCurrentMonth((month) => (month === 0 ? 11 : month - 1));
    setCurrentYear((year) => (currentMonth === 0 ? year - 1 : year));
  };

  const next = () => {
    setCurrentMonth((month) => (month === 11 ? 0 : month + 1));
    setCurrentYear((year) => (currentMonth === 11 ? year + 1 : year));
  };
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h2 className="fs-4 mb-0">
        {monthsOfYear[currentMonth]} {currentYear}
      </h2>
      <div>
        <button
          className="btn btn-outline-info btn-sm me-2 rounded-circle"
          onClick={prev}
        >
          <i className="bx bx-chevron-left"></i>
        </button>
        <button
          className="btn btn-outline-info btn-sm me-2 rounded-circle"
          onClick={next}
        >
          <i className="bx bx-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
