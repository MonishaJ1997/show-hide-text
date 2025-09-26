import React, { useState } from "react";
import "./ShowHideText.css";

const ShowHideText = () => {
  const [showText, setShowText] = useState(true);

  const toggleText = () => {
    setShowText(!showText);
  };

  // Container styling
  const containerStyle = {
    border: "2px solid #ccc",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    width: "250px",
    backgroundColor: "#fff",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
    
  };

  return (
    <div style={containerStyle}>
      <button className="toggle-btn" onClick={toggleText}>
        {showText ? "Hide" : "Show"} Text
      </button>

      {showText && <p className="hello-text">Hello, World!</p>}
    </div>
  );
};

export default ShowHideText;
