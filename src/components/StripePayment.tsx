import React from "react";

interface StripePaymentProps {
  onSuccess?: () => void;
}

export default function StripePayment({ onSuccess }: StripePaymentProps) {
  const handleClick = async () => {
    // Redireciona diretamente para o Payment Link do Stripe
  window.location.href = "https://buy.stripe.com/14A3co63ed7F8rs8pc2sM00"; // Payment Link real do Stripe
  };

  return (
    <div className="flex flex-col items-center mt-8">
      <div className="flex items-center gap-2 mb-2">
  <span className="text-2xl font-bold text-black">0,99€</span>
  <span className="text-lg line-through text-gray-400">4,99€</span>
        <span className="text-blue-600 text-sm font-semibold">Promoção</span>
      </div>
      <button
        onClick={handleClick}
        className="bg-black text-white px-8 py-4 rounded-lg text-lg font-bold shadow hover:bg-blue-600 hover:text-white transition-colors border-2 border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
      >
        Pagar com Stripe
      </button>
    </div>
  );
}
