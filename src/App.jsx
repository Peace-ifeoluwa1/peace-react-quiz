import { useState } from "react";
import "./App.css";

function App() {
  const questions = [
    {
      question: "Which language is used to style web pages?",
      options: ["HTML", "CSS", "JavaScript", "Python"],
      answer: "CSS"
    },
    {
      question: "Which language makes websites interactive?",
      options: ["CSS", "HTML", "JavaScript", "SQL"],
      answer: "JavaScript"
    },
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
      ],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      options: ["//", "##", "/* ... */", "**"],
      answer: "//"
    },
    {
      question: "Which library are we using for this project?",
      options: ["Angular", "Vue", "React", "Django"],
      answer: "React"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  function handleNext() {
    if (!selectedAnswer) return;

    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore((prevScore) => prevScore + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prevIndex) => prevIndex + 1);
      setSelectedAnswer("");
    } else {
      setShowResult(true);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResult(false);
  }

  if (showResult) {
    return (
      <div className="app">
        <div className="result-card">
          <h1>Quiz Completed!</h1>

          <div className="result-icon">🏆</div>

          <h2>Your Final Score</h2>

          <div className="score">
            {score} / {questions.length}
          </div>

          <p>
            {score >= 4
              ? "Excellent work! You did amazing."
              : score >= 2
              ? "Good effort! Keep practising."
              : "Don't give up. Keep learning!"}
          </p>

          <button className="next-btn" onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="quiz-container">
        <h1>React Quiz App</h1>

        <p className="subtitle">
          Test your knowledge and challenge yourself!
        </p>

        <div className="progress-info">
          <span>
            Question {currentQuestion + 1} of {questions.length}
          </span>

          <span>Score: {score}</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`
            }}
          ></div>
        </div>

        <h2 className="question">
          {questions[currentQuestion].question}
        </h2>

        <div className="options">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className={
                selectedAnswer
                  ? option === questions[currentQuestion].answer
                    ? "correct"
                    : selectedAnswer === option
                    ? "wrong"
                    : ""
                  : ""
              }
              onClick={() => setSelectedAnswer(option)}
              disabled={!!selectedAnswer}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          className="next-btn"
          onClick={handleNext}
          disabled={!selectedAnswer}
        >
          {currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question"}
        </button>
      </div>
    </div>
  );
}

export default App;