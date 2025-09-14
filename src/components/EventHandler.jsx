const EventHandler = ({ setShowEventPopup }) => {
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
