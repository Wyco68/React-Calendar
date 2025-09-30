//Hooks
import { useContext } from "react";

//Components
import { AppContext, AppProvider } from "./AppContext";
import Events from "./Events";
import MonthView from "./MonthView";
import WeekView from "./WeekView";

// life is easier with giving less props
export function useApp() {
  return useContext(AppContext);
}

const CalendarApp = () => {
  return (
    <AppProvider>
      <div className="row">
        <div className="col-md-6">
          <MonthView />
          <Events />
        </div>
        <div className="col-md-6">
          <WeekView />
        </div>
      </div>
    </AppProvider>
  );
};

export default CalendarApp;
