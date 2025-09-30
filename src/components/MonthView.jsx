import React from "react";
import Navbar from "./Navbar";
import Days from "./Days";

const MonthView = () => {
  return (
    <div style={{height:"500px"}}>
      <Navbar />
      <Days />
    </div>
  );
};

export default MonthView;
