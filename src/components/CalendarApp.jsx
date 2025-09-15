//Hooks
import { useContext } from "react";

//Components
import { AppContext, AppProvider } from "./AppContext";
import Navbar from "./Navbar";
import Days from "./Days";
import Events from "./Events";

// life is easier with giving less props
export function useApp() {
  return useContext(AppContext);
}

const CalendarApp = () => {
  return (
    <AppProvider>
      <div className="row">
        <div className="col-md-6">
          <Navbar />
          <Days />
        </div>
        <div className="col-md-6">
          <Events />
        </div>
      </div>
    </AppProvider>
  );
};

export default CalendarApp;
