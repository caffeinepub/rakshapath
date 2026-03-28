import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import type { View } from "./hooks/useQueries";
import AdminView from "./views/AdminView";
import HomeView from "./views/HomeView";
// Learning Hub and Intelligence Feed are kept in code but not shown
// import IntelligenceFeedView from "./views/IntelligenceFeedView";
// import LearningHubView from "./views/LearningHubView";

export default function App() {
  const [activeView, setActiveView] = useState<View>("home");

  useEffect(() => {
    if (window.location.hash === "#admin") {
      setActiveView("admin");
    }
  }, []);

  const handleViewChange = (view: View) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-midnight font-jakarta">
      <Navbar activeView={activeView} onViewChange={handleViewChange} />

      <div key={activeView} className="animate-fade-in-up">
        {activeView === "home" && <HomeView onViewChange={handleViewChange} />}
        {activeView === "admin" && <AdminView />}
        {/* Learning Hub and Intelligence Feed hidden for now — views preserved in codebase */}
        {/* {activeView === "learning" && <LearningHubView />} */}
        {/* {activeView === "intelligence" && <IntelligenceFeedView />} */}
      </div>
    </div>
  );
}
