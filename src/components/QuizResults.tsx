import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, TrendingUp, Award, RotateCcw } from "lucide-react";
import StripePayment from "./StripePayment";

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const QuizResults = ({ score, totalQuestions, onRestart }: QuizResultsProps) => {
  const [paid, setPaid] = React.useState(false);
  const percentage = (score / totalQuestions) * 100;
  const iqScore = Math.round(85 + (percentage * 0.3));

  const getLevel = (iq: number) => {
    if (iq >= 130) return { label: "Muito Superior", color: "text-purple-600" };
    if (iq >= 120) return { label: "Superior", color: "text-blue-600" };
    if (iq >= 110) return { label: "Acima da Média", color: "text-green-600" };
    if (iq >= 90) return { label: "Média", color: "text-yellow-600" };
    if (iq >= 80) return { label: "Abaixo da Média", color: "text-orange-600" };
    return { label: "Muito Abaixo da Média", color: "text-red-600" };
  };

  const level = getLevel(iqScore);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 md:p-12 text-center shadow-[var(--shadow-elegant)]">
        <div className="mb-6 flex justify-center">
          <div className="p-6 rounded-full bg-neutral-200">
            <Award className="w-16 h-16 text-neutral-600" />
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-neutral-800">
          Teste Concluído!
        </h1>

        {!paid ? (
          <div className="mb-8">
            <div className="inline-block p-8 rounded-2xl bg-neutral-100 border-2 border-neutral-200">
              <div className="text-2xl md:text-3xl font-bold text-neutral-500 mb-2">
                Resultado disponível após pagamento
              </div>
              <div className="text-lg text-neutral-400">Pague para ver sua pontuação de QI estimada</div>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <div className="inline-block p-8 rounded-2xl bg-neutral-100 border-2 border-neutral-200">
                <div className="text-6xl md:text-7xl font-bold text-neutral-800 mb-2">
                  {iqScore}
                </div>
                <div className="text-lg text-neutral-500">Pontuação de QI Estimada</div>
              </div>
            </div>
            <div className={`text-2xl font-semibold mb-8 text-neutral-700`}> 
              {level.label}
            </div>
          </>
        )}

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Brain className="w-5 h-5 text-primary" />
              <div className="font-bold text-2xl">{score}</div>
            </div>
            <div className="text-sm text-muted-foreground">Respostas Corretas</div>
          </div>
          
          <div className="p-4 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div className="font-bold text-2xl">{percentage.toFixed(0)}%</div>
            </div>
            <div className="text-sm text-muted-foreground">Aproveitamento</div>
          </div>
          
          <div className="p-4 rounded-lg bg-secondary/50">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award className="w-5 h-5 text-primary" />
              <div className="font-bold text-2xl">{totalQuestions}</div>
            </div>
            <div className="text-sm text-muted-foreground">Total de Questões</div>
          </div>
        </div>

        <div className="mb-8 p-4 rounded-lg bg-secondary/30 text-sm text-left">
          <p className="text-muted-foreground">
            <strong>Nota:</strong> Este é um teste estimado de QI baseado em suas respostas. 
            Para uma avaliação precisa e profissional, consulte um psicólogo especializado.
            Os testes de QI oficiais levam em conta diversos fatores adicionais.
          </p>
        </div>

          {/* Pagamento Stripe */}
          <div className="mb-8">
            <StripePayment onSuccess={() => setPaid(true)} />
          </div>

          <Button 
            onClick={onRestart}
            size="lg"
            className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Refazer Teste
          </Button>
      </Card>
    </div>
  );
};

export default QuizResults;
