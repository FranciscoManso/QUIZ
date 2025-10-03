import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Question } from "@/data/questions";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface QuizQuestionProps {
  question: Question;
  currentQuestion: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelectAnswer: (answerIndex: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

const categoryColors = {
  logical: 'text-blue-600',
  mathematical: 'text-purple-600',
  verbal: 'text-green-600',
  pattern: 'text-orange-600'
};

const categoryLabels = {
  logical: 'Lógica',
  mathematical: 'Matemática',
  verbal: 'Verbal',
  pattern: 'Padrões'
};

const QuizQuestion = ({
  question,
  currentQuestion,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious
}: QuizQuestionProps) => {
  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl p-6 md:p-10 shadow-[var(--shadow-elegant)]">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-muted-foreground">
              Pergunta {currentQuestion} de {totalQuestions}
            </span>
            <span className={`text-sm font-semibold ${categoryColors[question.category]}`}>
              {categoryLabels[question.category]}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="mb-8">
          <h2 className="text-xl md:text-2xl font-semibold mb-6 text-foreground leading-relaxed">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => onSelectAnswer(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswer === index
                    ? 'border-primary bg-primary/5 shadow-md scale-[1.02]'
                    : 'border-border hover:border-primary/50 hover:bg-secondary/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedAnswer === index
                        ? 'border-primary bg-primary'
                        : 'border-muted-foreground'
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                    )}
                  </div>
                  <span className="text-base font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between gap-4">
          <Button
            onClick={onPrevious}
            disabled={!canGoPrevious}
            variant="outline"
            className="px-6"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>

          <Button
            onClick={onNext}
            disabled={!canGoNext}
            className="px-6 bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            {currentQuestion === totalQuestions ? 'Finalizar' : 'Próxima'}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default QuizQuestion;
