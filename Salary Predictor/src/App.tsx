import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home.tsx";
import About from "./Pages/About.tsx";
import SalaryPredictor from "./Pages/SalaryPredictor.tsx";
import Navbar from "./components/Navbar.tsx";

function App() {
  return (
    <>
      <Navbar />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/SalaryPredictor" element={<SalaryPredictor />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
