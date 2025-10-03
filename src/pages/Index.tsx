import { useState } from "react";
import QuizStart from "@/components/QuizStart";
import QuizQuestion from "@/components/QuizQuestion";
import QuizResults from "@/components/QuizResults";
import { questions } from "@/data/questions";

type QuizState = 'start' | 'quiz' | 'results';

const Index = () => {
  const [quizState, setQuizState] = useState<QuizState>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));

  const handleStart = () => {
    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setAnswers(new Array(questions.length).fill(null));
  };

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizState('results');
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleRestart = () => {
    setQuizState('start');
    setCurrentQuestionIndex(0);
    setAnswers(new Array(questions.length).fill(null));
  };

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      if (answer === questions[index].correctAnswer) {
        return score + 1;
      }
      return score;
    }, 0);
  };

  if (quizState === 'start') {
    return <QuizStart onStart={handleStart} />;
  }

  if (quizState === 'results') {
    return (
      <QuizResults 
        score={calculateScore()} 
        totalQuestions={questions.length}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <QuizQuestion
      question={questions[currentQuestionIndex]}
      currentQuestion={currentQuestionIndex + 1}
      totalQuestions={questions.length}
      selectedAnswer={answers[currentQuestionIndex]}
      onSelectAnswer={handleSelectAnswer}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canGoNext={answers[currentQuestionIndex] !== null}
      canGoPrevious={currentQuestionIndex > 0}
    />
  );
};

export default Index;
