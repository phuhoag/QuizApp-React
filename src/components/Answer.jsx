import { useRef } from "react";

export default function Answer({
  answer,
  selectedAnswer,
  answerState,
  onSelect,
}) {
  const shuffledAnswers = useRef();

  function shuffleArray(array) {
    for (let i = array.length - 1; i >= 1; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  if (!shuffledAnswers.current) {
    shuffledAnswers.current = [...answer];
    shuffleArray(shuffledAnswers.current);
  }
  return (
    <>
      <ul id="answers">
        {/* {QUESTIONS[activeAnswer].answers.map((answer) => ( */}
        {/* Phải dùng .current để truy cập giá trị trong useRef object */}
        {shuffledAnswers.current.map((answer) => {
          const isSelected = selectedAnswer === answer;
          let cssClass = "";

          if (answerState === "answered" && isSelected) {
            cssClass = "selected";
          }

          if (
            (answerState === "correct" || answerState === "wrong") &&
            isSelected
          ) {
            cssClass = answerState;
          }

          return (
            <li key={answer} className="answer">
              <button
                className={cssClass}
                disabled={answerState !== ""}
                onClick={() => onSelect(answer)}
              >
                {answer}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
