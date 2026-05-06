export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of options
}

export interface QuizTopic {
  id: string;
  title: string;
  description: string;
  icon: string;
  questions: Question[];
}

export interface QuizState {
  currentTopic: QuizTopic | null;
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  answers: number[]; // User's selected answer indices
  timeLeft: number;
}
