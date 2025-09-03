import React from "react";
import type { Question } from "../Data/Questions.tsx";

interface Props {
  question: Question;
  handleAnswer: (answer: string) => void;
  selectedAnswer: string | null;
}

const QuestionCard: React.FC<Props> = ({ question, handleAnswer, selectedAnswer }) => {
  return (
    <div className="question-card">
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((option) => {
        
          let className = "";
            if (selectedAnswer) {
            if (option === question.answer) {
              className = "correct"; 
            } else if (option === selectedAnswer) {
              className = "wrong"; 
            }
          }

          return (
            <button
              key={option}
              onClick={() => !selectedAnswer && handleAnswer(option)} 
              className={className}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;
