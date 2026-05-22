import { useRef } from "react";

export default function Answer({
  answers,
  selectedAnswer,
  answerState,
  onSelect,
}) {
  const shuffelAnswers = useRef();

  if (!shuffelAnswers.current) {
    shuffelAnswers.current = [...answers];
    shuffelAnswers.current.sort(() => Math.random() - 0.5);
  }
  return (
    <ul id="answers">
      {shuffelAnswers.current.map((ansewr) => {
        const isSelected = selectedAnswer === ansewr;

        let classStayle;
        if (answerState === "answered" && isSelected) {
          classStayle = "selected";
        }

        if (
          (answerState === "correct" || answerState === "wrong") &&
          isSelected
        ) {
          classStayle = answerState;
        }

        return (
          <li key={ansewr} className="answer">
            <button
              onClick={() => onSelect(ansewr)}
              className={classStayle}
              disabled={answerState !== ""}
            >
              {ansewr}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
