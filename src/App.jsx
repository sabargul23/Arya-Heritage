import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AdminLayout from "./admin/adminlanlayout";

function App() {
  return (
    <Routes>
      {/* Customer System */}
      <Route path="/" element={<Home />} />

      {/* Admin System */}
      <Route path="/admin/*" element={<AdminLayout />} />
    </Routes>
  );
}

export default App;