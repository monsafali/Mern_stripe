import express from "express"
import dotenv from "dotenv"
dotenv.config();
import cors from 'cors'
import Stripe from "stripe";
const app = express()

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
app.use(express.json())
app.use(cors({
    origin: process.env.CLIENT_URL,
}))







app.post("/create-checkout-session", async (req, res) => {
  try {
    const { product } = req.body;
    // console.log("Received product:", product); // ✅ Add this line

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              images: [product.image], // ✅
            },
            unit_amount: product.price * 100,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe Error:", error);
    res.status(500).json({ error: error.message });
  }
});



app.listen(5000, () => console.log("Server is running on port 5000"))