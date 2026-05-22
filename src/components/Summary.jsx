import completedImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions.js";
export default function Summary({ userAnswers }) {
  const skippedAswers = userAnswers.filter((answer) => answer === null);
  const correctAswers = userAnswers.filter(
    (answer, index) => answer === QUESTIONS[index].answers[0]
  );

  const skippedAswersShare = Math.round(
    (skippedAswers.length / userAnswers.length) * 100
  );
  const correctAswersShare = Math.round(
    (correctAswers.length / userAnswers.length) * 100
  );

  const wrongAswersShare = 100 - skippedAswersShare - correctAswersShare;

  return (
    <div id="summary">
      <img src={completedImg} alt="completed img" />
      <h2>Quiz Completed!</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{skippedAswersShare}%</span>
          <span className="text">Skipd</span>
        </p>
        <p>
          <span className="number">{correctAswersShare}%</span>
          <span className="text">answerd correctly</span>
        </p>
        <p>
          <span className="number">{wrongAswersShare}%</span>
          <span className="text">answerd incorrectly</span>
        </p>
      </div>
      <ol>
        {userAnswers.map((answer, index) => {
          let cssStayle = "user-answer";
          if (answer === null) {
            cssStayle += " skipped";
          } else if (answer === QUESTIONS[index].answers[0]) {
            cssStayle += " correct";
          } else {
            cssStayle += " wrong";
          }
          return (
            <li key={index}>
              <h3>{index + 1}</h3>
              <p className="question">{QUESTIONS[index].text}</p>
              <p className={cssStayle}>{answer ?? "Skiped"}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
