import { use, useState } from "react";
import predict from "../model.tsx";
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

function Scale(years: number): number {
  const mean = model.mean[model.mean.length - 1];
  const scale = model.scale[model.scale.length - 1];
  return (years - mean) / scale;
}

const input_row = {
  job_title: "AI Engineer",
  company_size: "Medium",
  education_level: "Bachelor",
  location: "India",
  industry: "Healthcare",
  experience_years: 10,
};

interface Props {
  questions: [string, string[]][];
}

function Questionaire({ questions }: Props) {
  const [questionShown, setQuestionShown] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  let questions_left = questions.length - questionShown;
  let switched_answer = false;
  const [experienceYears, setExperienceYears] = useState(0);

  return (
    <>
      {questions.map((questionText, i) => (
        <div
          className={(questionShown === i ? "" : "d-none") + " "}
          key={questionText[0]}
        >
          <div className="row gy-0">
            <p>{questionText[0]}</p>
          </div>

          <div className="container row">
            <div className="col-6 offset-2">
              <select
                className="form-select"
                onChange={(e) => {
                  setAnswers((prev) => {
                    const copy = [...prev];
                    copy[i] = e.target.value;
                    switched_answer = true;
                    return copy;
                  });
                }}
                id={"FormControlSelect " + questionText[0]}
              >
                {questionText[1].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="btn button-color col-2"
              onClick={() => {
                switched_answer
                  ? null
                  : setAnswers((prev) => [...prev, questionText[1][0]]);
                setQuestionShown(questionShown + 1);
              }}
            >
              Next
            </button>
          </div>
        </div>
      ))}

      <div className={questions_left <= 0 ? "" : "d-none"}>
        <div className="row">
          <p className="col-12">Future Years of Experience</p>
        </div>

        <div className="row">
          <div className="col-6 offset-2">
            <input
              type="range"
              min="0"
              max="50"
              className="form-range"
              value={experienceYears}
              onChange={(e) => setExperienceYears(parseInt(e.target.value))}
            />
          </div>
          <p className="col-auto text-center">{experienceYears} years</p>
        </div>
        <div className="row mt-3">
          <h3 className="col-12">
            Your Predicted Salary is: $
            {Number(
              predict(
                {
                  job_title: answers[0],
                  education_level: answers[1],
                  company_size: answers[2],
                  location: answers[3],
                  industry: answers[4],
                  experience_years: 0, //Default value for now make it a slider later maybe im lazy
                },
                model,
              ) +
                model.coefficients[model.coefficients.length - 1] *
                  Scale(experienceYears),
            ).toFixed(2)}
          </h3>
        </div>
      </div>
    </>
  );
}

export default Questionaire;
