const Item = () => {
  return (
    <div className="d-flex align-items-center justify-content-between p-4 rounded mb-3 bg-primary">
      <div>
        <div className="fw-bold">August 9 2025</div>
        <div className="small">10:00</div>
      </div>
      <div className="d-flex align-items-center gap-3">
        <span className="fw-bold">Meeting</span>
        <button className="btn btn-sm btn-light rounded-circle">
          <i className="bx bxs-edit-alt"></i>
        </button>
        <button className="btn btn-sm btn-light rounded-circle">
          <i className="bx bxs-message-alt-x"></i>
        </button>
      </div>
    </div>
  );
};

export default Item;
