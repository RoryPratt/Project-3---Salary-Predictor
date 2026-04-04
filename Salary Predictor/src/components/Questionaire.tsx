import { useState } from "react";

interface Props {
  questions: [string, string[]][];
}

function Questionaire({ questions }: Props) {
  const [questionShown, setQuestionShown] = useState(0);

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
            id={"FormControlSelect " + questionText[0]}
          >
            {questionText[1].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <button onClick={() => setQuestionShown(questionShown + 1)}>
            Next
          </button>
        </div>
      ))}
    </>
  );
}

export default Questionaire;
