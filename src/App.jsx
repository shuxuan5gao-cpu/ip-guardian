import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import IPCategories from "./components/IPCategories.jsx";
import LearningPath from "./components/LearningPath.jsx";
import CaseLibrary from "./components/CaseLibrary.jsx";
import RiskAssessment from "./components/RiskAssessment.jsx";
import AIAssistant from "./components/AIAssistant.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Highlights from "./components/Highlights.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <IPCategories />
        <LearningPath />
        <CaseLibrary />
        <RiskAssessment />
        <AIAssistant />
        <Dashboard />
        <Highlights />
      </main>
      <Footer />
    </div>
  );
}
