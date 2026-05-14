import React, { useState, useEffect, useRef } from "react";
import "./activity2.css";

export default function Activity2() {
  const [isDark, setIsDark] = useState(false);
  const clickCount = useRef(0);
  const isSurprise = clickCount.current === 50;

  useEffect(() => {
    document.title = isSurprise ? "ERROR" : isDark ? "Dark Mode" : "Light Mode";
  }, [isDark, isSurprise]);

  const toggleTheme = () => {
    setIsDark(!isDark);
    clickCount.current += 1;
  };

  let message;
  if (clickCount.current === 0) {
    message = "Click the button to start!";
  } else if (clickCount.current === 50) {
    message = "Look what you've done!";
  } else {
    message = `You have toggled ${clickCount.current} times.`;
  }

  let themeClass;
  if (isSurprise) {
    themeClass = "Surprise";
  } else {
    themeClass = isDark ? "dark" : "light";
  }

  return (
    <div className={`app-container ${themeClass}`}>
      <h1>
        {isSurprise ? "Oh no :(" : isDark ? "🌙 Good Evening" : "☀️ Good Day"}
      </h1>

      <button onClick={toggleTheme}>
        {isSurprise ? "Ignore" : isDark ? "Light Mode" : "Dark Mode"}
      </button>

      <p>{message}</p>

      {clickCount.current == 50 && <p>This is all your fault!</p>}
    </div>
  );
}
