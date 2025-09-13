const Days = () => {
  return (
    <>
      <div className="container-fluid p-0">
        {/* WeekDays */}
        <div className="row g-0 text-center fw-bold border-bottom border-secondary mb-2">
          <div className="col p-1">Sun</div>
          <div className="col p-1">Mon</div>
          <div className="col p-1">Tue</div>
          <div className="col p-1">Wed</div>
          <div className="col p-1">Thu</div>
          <div className="col p-1">Fri</div>
          <div className="col p-1">Sat</div>
        </div>

        {/* Grid */}
        <div className="row g-0">
          <div className="d-flex flex-wrap">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <div
                key={day}
                className="text-center align-content-center border border-secondary"
                style={{ width: "14.28%", height: "70px" }}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Days;
