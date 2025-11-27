import Home from "./pages/Home.jsx";
import Help from "./pages/Help.jsx";
import Safeguarding from "./pages/Safeguarding.jsx";
import Knowledge from "./pages/Knowledge.jsx";
import Onboarding from "./pages/Onboarding.jsx"; // ✅ add this line
import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/help" element={<Help />} />
      <Route path="/safeguarding" element={<Safeguarding />} />
      <Route path="/knowledge" element={<Knowledge />} />
      <Route path="/onboarding" element={<Onboarding />} /> {/* ✅ new route */}
    </Routes>
  );
}
