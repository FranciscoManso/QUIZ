
// Backend Stripe Checkout (Node.js Express) - ES Module
import express from 'express';
import dotenv from 'dotenv';
import Stripe from 'stripe';
import cors from 'cors';

dotenv.config();
const app = express();
// Use variável de ambiente para a chave secreta do Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors());
app.use(express.json());

app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: 'Resultado Teste de QI',
            },
            unit_amount: 99, // 0.99 euro em centavos
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: req.headers.origin + '?success=true',
      cancel_url: req.headers.origin + '?canceled=true',
    });
    res.json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const PORT1 = 4242;
const PORT2 = 8080;
app.listen(PORT1, () => console.log(`Stripe server running on port ${PORT1}`));
app.listen(PORT2, () => console.log(`Stripe server running on port ${PORT2}`));
