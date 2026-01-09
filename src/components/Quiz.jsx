import QUESTIONS from "../questions.js";
import { useState, useCallback } from "react";
import Summary from "./Summary.jsx";
import Question from "./Question.jsx";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeAnswer = userAnswers.length;

  const quizComplete = activeAnswer === QUESTIONS.length;

  const handleAnswer = useCallback(function handleAnswer(selectedAnswer) {
    setUserAnswers((prevAnswer) => {
      return [...prevAnswer, selectedAnswer];
    });
  }, []);

  const skipHandleAnswer = useCallback(() => {
    handleAnswer(null);
  }, [handleAnswer]);

  if (quizComplete) {
    return <Summary userAnswers={userAnswers} />;
  }

  return (
    <div id="quiz">
      <Question
        key={activeAnswer}
        index={activeAnswer}
        onSelectAnswer={handleAnswer}
        onTimeOut={skipHandleAnswer}
      />
    </div>
  );
}
