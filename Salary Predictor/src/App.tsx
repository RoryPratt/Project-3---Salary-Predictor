import predict from "./model.tsx";
import Questionaire from "./components/Questionaire.tsx";

type ModelData = {
  categorical_features: string[];
  ohe_categories: string[][];
  mean: number[];
  scale: number[];
  coefficients: number[];
  intercept: number;
};

import rawmodel from "./model_parameters.json";

const model = rawmodel as ModelData;

const input_row = {
  job_title: "AI Engineer",
  company_size: "Medium",
  education_level: "Bachelor",
  location: "India",
  industry: "Healthcare",
  experience_years: 10,
};

function App() {
  return (
    <>
      <h1>Salary Predictor</h1>
      <Questionaire />
    </>
  );
}

export default App;
