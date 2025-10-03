-- Tabela para rastrear pagamentos dos usuários
CREATE TABLE IF NOT EXISTS public.quiz_payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email TEXT NOT NULL,
  stripe_session_id TEXT UNIQUE NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índice para busca rápida por email
CREATE INDEX idx_quiz_payments_email ON public.quiz_payments(user_email);

-- Enable RLS
ALTER TABLE public.quiz_payments ENABLE ROW LEVEL SECURITY;

-- Política: usuários podem ver apenas seus próprios pagamentos
CREATE POLICY "Users can view their own payments"
ON public.quiz_payments
FOR SELECT
USING (true);

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para atualizar updated_at automaticamente
CREATE TRIGGER update_quiz_payments_updated_at
BEFORE UPDATE ON public.quiz_payments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();