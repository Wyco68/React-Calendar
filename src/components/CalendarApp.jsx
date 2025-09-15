//Hooks
import { useContext } from "react";

//Components
import Events from "./Events";
import { AppContext, AppProvider } from "./AppContext";
import Days from "./Days";

// life is easier with giving less props
export function useApp() {
  return useContext(AppContext);
}

const CalendarApp = () => {
  return (
    <AppProvider>
      <div className="row">
        <div className="col-md-6">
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
