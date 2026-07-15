import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Unconscious from "./pages/Unconscious";
import CPR from "./pages/CPR";
import RecoveryPosition from "./pages/Recovery-position"
import AED from "./pages/AED";
import Bleeding from "./pages/Bleeding";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guide/unconscious" element={<Unconscious />} />
        <Route path="/guide/cpr" element={<CPR />} />
        <Route path="/guide/recoveryPosition" element={<RecoveryPosition />} />
        <Route path="/guide/aed" element={<AED />} />
        <Route path="/guide/bleeding" element={<Bleeding />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;