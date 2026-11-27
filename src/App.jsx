// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ProfileSetup from "./pages/ProfileSetup";
import MedicalHistory from "./pages/MedicalHistory";
import HealthFocus from "./pages/HealthFocus";
import BodyConcern from "./pages/BodyConcern";
import SymptomAssessment from "./pages/SymptomAssessment";
import HealthAssessmentResult from "./pages/HealthAssessmentResult";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
        <Route path="/medical-history" element={<MedicalHistory />} />
        <Route path="/health-focus" element={<HealthFocus />} />
        <Route path="/body-concern" element={<BodyConcern />} />
        <Route path="/symptom-assessment" element={<SymptomAssessment />} />
        <Route path="/health-assessment-result" element={<HealthAssessmentResult />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;