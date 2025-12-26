import { BrowserRouter, Routes, Route } from "react-router-dom";
import GlobalGate from "./routes/GlobalGate";
import Landing from "./routes/Landing";
import GovtLogin from "./routes/GovtLogin";
import CitizenRegister from "./routes/CitizenRegister";
import GovtDashboard from "./govt/GovtDashboard";
import CitizenDashboard from "./citizen/CitizenDashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GlobalGate />} />
        <Route path="/home" element={<Landing />} />
        <Route path="/govt-login" element={<GovtLogin />} />
        <Route path="/citizen-register" element={<CitizenRegister />} />
        <Route path="/govt/*" element={<GovtDashboard />} />
        <Route path="/citizen/*" element={<CitizenDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
