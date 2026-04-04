import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.tsx";
import About from "./Pages/About.tsx";
import SalaryPredictor from "./Pages/SalaryPredictor.tsx";

function App() {
  return (
    <>
      <nav className="navbar navbar-expand">
        <div className="container bg-light">
          <a className="navbar-brand" href="SalaryPredictor">
            Salary Predictor
          </a>
          <ul className="navbar-nav">
            <li>
              <a className="nav-link" href="home">
                Home
              </a>
            </li>
            <li>
              <a className="nav-link" href="about">
                About
              </a>
            </li>
          </ul>
        </div>
      </nav>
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

/**
 *
 */
