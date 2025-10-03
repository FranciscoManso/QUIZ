import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain } from "lucide-react";

interface QuizStartProps {
  onStart: () => void;
}

const QuizStart = ({ onStart }: QuizStartProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 md:p-12 text-center shadow-[var(--shadow-elegant)]">
        <div className="mb-6 flex justify-center">
          <div className="p-6 rounded-full bg-gradient-to-br from-primary to-accent">
            <Brain className="w-16 h-16 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Teste de QI
        </h1>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">
          Avalie suas habilidades cognitivas através de 40 perguntas cuidadosamente elaboradas. 
          O teste inclui desafios de lógica, matemática, raciocínio verbal e reconhecimento de padrões.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-8 text-sm">
          <div className="p-4 rounded-lg bg-secondary/50">
            <div className="font-bold text-primary text-2xl mb-1">40</div>
            <div className="text-muted-foreground">Perguntas</div>
          </div>
          <div className="p-4 rounded-lg bg-secondary/50">
            <div className="font-bold text-primary text-2xl mb-1">~15</div>
            <div className="text-muted-foreground">Minutos</div>
          </div>
          <div className="p-4 rounded-lg bg-secondary/50">
            <div className="font-bold text-primary text-2xl mb-1">4</div>
            <div className="text-muted-foreground">Categorias</div>
          </div>
        </div>

        <Button 
          onClick={onStart}
          size="lg"
          className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
        >
          Iniciar Teste
        </Button>

        <p className="text-xs text-muted-foreground mt-6">
          Responda com calma e atenção. Não há limite de tempo.
        </p>
      </Card>
    </div>
  );
};

export default QuizStart;
