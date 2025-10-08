import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import RoleSelection from "./pages/RoleSelection.jsx";
import ZoneSelection from "./pages/ZoneSelection.jsx";
import PondList from "./pages/PondList.jsx";
import UploadEdna from "./pages/UploadEdna.jsx";
import MapPage from "./pages/MapPage.jsx";
import Guidelines from "./pages/Guidelines.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/zone" element={<ZoneSelection />} />
        <Route path="/ponds/:zone" element={<PondList />} />
        <Route path="/upload" element={<UploadEdna />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/guidelines" element={<Guidelines />} />
      </Routes>
    </Router>
  );
}
