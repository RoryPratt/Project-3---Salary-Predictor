import React, { useState } from "react";
import Question from "./Question.tsx";

interface Props {
    questions: string[];
}

function Questionaire ({ questions }: Props) {
    const [questionShown, setQuestionShown] = useState(0)

    return (
        <>
            {questions.map((questionText, i) => (
                <Question key={questionText} index={i}>{questionText}</Question>>
            ))}
        </>
    );
}

export default Questionaire;