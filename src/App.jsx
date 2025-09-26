import React from "react";
import ShowHideText from "./components/ShowHideText.jsx";

const App = () => {
  return (
    <div
      style={{
        display: "flex" ,             // enables flexbox
        justifyContent: "center",    // horizontal center
        alignItems: "center",        // vertical center
          // full viewport height
        // optional background
      }}
    >
      <ShowHideText />
    </div>
  );
};

export default App;
