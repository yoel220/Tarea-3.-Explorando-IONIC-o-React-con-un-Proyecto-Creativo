import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import Home from "./pages/Home";
import Sumadora from "./pages/Sumadora";
import Traductor from "./pages/Traductor";
import TablaMultiplicar from "./pages/TablaMultiplicar";
import Experiencia from "./pages/Experiencia";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Menu />
        <main style={{ padding: "2rem", flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sumadora" element={<Sumadora />} />
            <Route path="/traductor" element={<Traductor />} />
            <Route path="/tabla" element={<TablaMultiplicar />} />
            <Route path="/experiencia" element={<Experiencia />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
