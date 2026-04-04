function Navbar() {
  return (
    <nav className="navbar navbar-expand sticky-top">
      <div className="container nav-background rounded">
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
