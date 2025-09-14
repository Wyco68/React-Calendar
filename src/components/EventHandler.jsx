// hided this for a while
const EventHandler = () => {
  return (
    <div className="card bg-transparent shadow-lg p-3">
      <button
        type="button"
        className="btn-close btn-close-white position-absolute top-0 end-0 m-2"
        aria-label="Close"
      ></button>
      <div className="mb-3">
        <label className="form-label text-info fw-bold">Time</label>
        <div className="d-flex gap-2">
          <input
            type="number"
            className="form-control bg-secondary border-dark"
            placeholder="HH"
            min={0}
            max={24}
          />
          <input
            type="number"
            className="form-control bg-secondary border-dark"
            placeholder="MM"
            min={0}
            max={60}
          />
        </div>
      </div>
      <textarea
        className="form-control bg-secondary border-dark mb-3"
        placeholder="Enter Event Text (Maximum 60 Characters)"
        maxLength={60}
        rows={3}
      ></textarea>
      <button className="btn w-100 fw-bold text-white bg-primary">
        ADD EVENT
      </button>
    </div>
  );
};

export default EventHandler;
