import Questionaire from "../components/Questionaire.tsx";
import "../App.css";

type ModelData = {
  categorical_features: string[];
  ohe_categories: string[][];
  mean: number[];
  scale: number[];
  coefficients: number[];
  intercept: number;
};

import rawmodel from "../model_parameters.json";

const model = rawmodel as ModelData;

function SalaryPredictor() {
  const questions = [
    ["What is your dream job title?", model["ohe_categories"][0]],
    ["What size company do you want to work at?", model["ohe_categories"][3]],
    [
      "What is your highest planned level of education?",
      model["ohe_categories"][1],
    ],
    ["Where do you want to work?", model["ohe_categories"][4]],
    ["What industry do you want to work in?", model["ohe_categories"][2]],
  ];

  return (
    <>
      <div className="container text-black row3 rounded">
        <div className="row">
          <h1>Computer Science Career Salary Outcomes</h1>
        </div>
        <div className="row mt-3 mb-3">
          <Questionaire questions={questions} />
        </div>
      </div>
    </>
  );
}

export default SalaryPredictor;
