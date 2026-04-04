function Navbar() {
  return (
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
  );
}

export default Navbar;
