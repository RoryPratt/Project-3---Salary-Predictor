import "./Home.css";

function Home() {
  return (
    <>
      <div className="row">
        <h1 className="col-12 text-white rounded home">
          Future Salary Predictor
        </h1>
      </div>
      <div className="row row1 text-white rounded shadow">
        <div className="col-4">
          <h2>Your Future Career in Computer Science</h2>
        </div>
        <div className="col-8">
          <p>
            Explore your future career in computer science and get a glimpse of
            where it could take you. This website helps predict your potential
            salary in a wide range of computer science related fields by
            considering factors that often shape career outcomes. Whether you
            are interested in software development, cybersecurity, data science,
            artificial intelligence, or other tech paths, our tool is designed
            to give you a helpful estimate and make career planning easier. Use
            it to better understand your opportunities, compare different
            directions, and start thinking about the future you want to build.
          </p>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-4 offset-4">
          <button
            onClick={() => {
              window.location.href = "/SalaryPredictor";
            }}
            className="btn btn-lg button-color text-white"
          >
            Get Started
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
