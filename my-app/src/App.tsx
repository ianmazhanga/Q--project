import { useState, useEffect } from "react";
// Audio URL constants
const BG_MUSIC_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
const WIN_SOUND_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
const LOSE_SOUND_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3";
import { questions } from "./Data/Questions.tsx";
import QuestionCard from "./components/QuestionsCard.tsx";
import Timer from "./components/Timer";
import "./App.css";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizEnded, setQuizEnded] = useState(false);
  const [timerReset, setTimerReset] = useState(false);

  const [bgMusic] = useState(new Audio(BG_MUSIC_URL));
  const [winSound] = useState(new Audio(WIN_SOUND_URL));
  const [loseSound] = useState(new Audio(LOSE_SOUND_URL));

  useEffect(() => {
    if (!quizEnded) {
      bgMusic.loop = true;
      bgMusic.play().catch(() => {
        console.log("Autoplay blocked, user interaction needed");
      });
    } else {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    }

    return () => {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    };
  }, [quizEnded, bgMusic]);

  useEffect(() => {
    if (quizEnded) {
      if (score > 20) {
        winSound.loop = true;
        winSound.play();
      } else {
        loseSound.loop = true;
        loseSound.play();
      }
    }

    return () => {
      winSound.pause();
      winSound.currentTime = 0;
      loseSound.pause();
      loseSound.currentTime = 0;
    };
  }, [quizEnded, score, winSound, loseSound]);

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    if (answer === questions[currentIndex].answer) {
      setScore((prev) => prev + 10);
    } else {
      setScore((prev) => prev - 10);
    }
    setTimeout(nextQuestion, 500);
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setTimerReset((prev) => !prev);
    } else {
      setQuizEnded(true);
    }
  };

  const handleTimeUp = () => {
    setScore((prev) => prev - 5);
    nextQuestion();
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setQuizEnded(false);
    setSelectedAnswer(null);
    setTimerReset((prev) => !prev);

    
    winSound.pause();
    winSound.currentTime = 0;

    loseSound.pause();
    loseSound.currentTime = 0;
  };

  if (quizEnded) {
    return (
      <div
        className="end-screen"
        style={{ color: score > 20 ? "green" : "red" }} 
      >
        <h2>Quiz Ended!</h2>
        <p>Your Score: {score}</p>
        <p>{score > 20 ? " Great Job! " : " Better Luck Next Time!"}</p>
        <button onClick={restartQuiz}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="app">
      <Timer duration={15} onTimeUp={handleTimeUp} resetFlag={timerReset} />
      <QuestionCard
        question={questions[currentIndex]}
        handleAnswer={handleAnswer}
        selectedAnswer={selectedAnswer}
      />
      <div className="score">Score: {score}</div>
    </div>
  );
}

