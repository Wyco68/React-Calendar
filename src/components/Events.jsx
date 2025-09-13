import Item from "./Item";
import EventHandler from "./EventHandler";

const Events = () => {
  return (
    <div className="row my-5">
      <div className="col-md-4">
        <EventHandler />
      </div>
      <div className="col-md-8">
        <Item />
      </div>
    </div>
  );
};

export default Events;
