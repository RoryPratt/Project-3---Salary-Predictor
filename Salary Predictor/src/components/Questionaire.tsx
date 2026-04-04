import { use, useState } from "react";
import predict from "../model.tsx";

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

  return (
    <>
      {questions.map((questionText, i) => (
        <div
          className={questionShown === i ? "" : "d-none"}
          key={questionText[0]}
        >
          <p>{questionText[0]}</p>
          <select
            className="form-control"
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
          <button
            className="btn btn-primary"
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
      ))}

      <h3 className={questions_left <= 0 ? "" : "d-none"}>
        Your Predicted Salary is: $
        {Number(
          predict(
            {
              job_title: answers[0],
              education_level: answers[1],
              company_size: answers[2],
              location: answers[3],
              industry: answers[4],
              experience_years: 10, //Default value for now make it a slider later maybe
            },
            model,
          ),
        ).toFixed(2)}
      </h3>
    </>
  );
}

export default Questionaire;
