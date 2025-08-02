import React, { useState, useEffect } from "react";
import ThemedBox from "./ThemedBox";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>Theme Toggle App</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <div style={{ marginTop: "30px" }}>
        <ThemedBox theme={theme} />
        <ThemedBox theme={theme} />
        <ThemedBox theme={theme} />
      </div>
    </div>
  );
}

export default App;
