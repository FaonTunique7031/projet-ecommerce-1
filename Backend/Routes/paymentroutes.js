const express = require('express');
const Stripe = require('stripe');

const router = express.Router();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Create a checkout session
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { amount, currency, productName } = req.body;

const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [
    {
      price_data: {
        currency: 'usd',
        product_data: { name: 'Sample Product' },
        unit_amount: amount, // $10
      },
      quantity: 1,
    },
  ],
  mode: 'payment',
  success_url: 'http://localhost:5500/index.html?status=success&session_id={CHECKOUT_SESSION_ID}',
  cancel_url: 'http://localhost:5500/index.html?status=cancel',

});
    res.json({ url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create checkout session.' });
  }
});


router.get('/verify-session', async (req, res) => {
  const { session_id } = req.query;
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    res.json({ payment_status: session.payment_status });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


module.exports = router;
