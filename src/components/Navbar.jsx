const Navbar = () => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h2 className="fs-4 mb-0">August 2025</h2>
      <div>
        <button className="btn btn-outline-info btn-sm me-2 rounded-circle">
          <i className="bx bx-chevron-left"></i>
        </button>
        <button className="btn btn-outline-info btn-sm me-2 rounded-circle">
          <i className="bx bx-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
