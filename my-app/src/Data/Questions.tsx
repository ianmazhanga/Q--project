export interface Question {
  answer: string;
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export const questions: Question[] = [
  {
      id: 1,
      question: "What is 2 + 2?",
      options: ["2", "3", "4", "5"],
      correctAnswer: "4",
      answer: "4"
  },
  {
    id: 2,
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "Rome", "Madrid"],
    correctAnswer: "Paris",
    answer: "Paris",
  },
  {
    id: 3,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correctAnswer: "Mars",
    answer: "Mars",
  },
  {
    id: 4,
    question: "What is 5 × 6?",
    options: ["11", "30", "25", "56"],
    correctAnswer: "30",
    answer: "30",
  },
  {
    id: 5,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Shakespeare", "Hemingway", "Tolkien", "Dickens"],
    correctAnswer: "Shakespeare",
    answer: "Shakespeare",
  },
  {
    id: 6,
    question: "What is the boiling point of water (°C)?",
    options: ["90", "80", "100", "120"],
    correctAnswer: "100",
    answer: "100",
  },
  {
    id: 7,
    question: "Which language is primarily used for web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    correctAnswer: "JavaScript",
    answer: "JavaScript",
  },
  {
    id: 8,
    question: "What is 12 ÷ 4?",
    options: ["2", "3", "4", "6"],
    correctAnswer: "3",
    answer: "3",
  },
  {
    id: 9,
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    correctAnswer: "Carbon Dioxide",
    answer: "Carbon Dioxide",
  },
  {
    id: 10,
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
    correctAnswer: "Da Vinci",
    answer: "Da Vinci",
  }
]