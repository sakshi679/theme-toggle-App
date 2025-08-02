import React from "react";

function ThemedBox({ theme }) {
  const boxStyle = {
    width: "200px",
    height: "100px",
    margin: "10px auto",
    borderRadius: "10px",
    color: theme === "light" ? "#000" : "#fff",
    backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "20px",
    transition: "all 0.3s ease"
  };

  return <div style={boxStyle}>{theme.toUpperCase()} MODE</div>;
}

export default ThemedBox;
