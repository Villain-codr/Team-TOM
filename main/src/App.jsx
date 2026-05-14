import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import HomePage from "./components/HomePage";
import Activity1 from "./activities/activity1/activity1";
import Activity2 from "./activities/activity2/activity2";
import Activity3 from "./activities/activity3/activity3";
import Activity4 from "./activities/activity4/activity4";
import "./App.css";

function GlobalBackButton() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/") return null;

  return (
    <button
      className="global-back-btn"
      onClick={() => navigate("/")}
      title="Back to Home"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      Home
    </button>
  );
}

function App() {
  const activities = [
    {
      id: "activity1",
      title: "Team Tom",
      description: "Meet our team and learn about our mission",
      component: Activity1,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      color: "#4CAF50",
    },
    {
      id: "activity2",
      title: "Theme Toggle",
      description: "Interactive dark and light mode switcher",
      component: Activity2,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ),
      color: "#2196F3",
    },
    {
      id: "activity3",
      title: "Product Catalog",
      description: "Browse products with interactive cards",
      component: Activity3,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
      color: "#FF9800",
    },
    {
      id: "activity4",
      title: "Superhero API",
      description: "Fetch and display superhero characters",
      component: Activity4,
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      color: "#9C27B0",
    },
  ];

  return (
    <>
      <GlobalBackButton />
      <Routes>
        <Route path="/" element={<HomePage activities={activities} />} />
        <Route path="/activity/activity1" element={<Activity1 />} />
        <Route path="/activity/activity2" element={<Activity2 />} />
        <Route path="/activity/activity3" element={<Activity3 />} />
        <Route path="/activity/activity4" element={<Activity4 />} />
      </Routes>
    </>
  );
}

export default App;
