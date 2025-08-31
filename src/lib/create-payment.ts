
import Stripe from "stripe";

interface PaymentDetails {
  name: string,
  description?: string
  amount: number
  orderId: number
  email: string
}

interface Payment {
  id: string
  url: string | null
}

const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY ?? "")

export const createPayment = async (details: PaymentDetails): Promise<Payment> => {
  const session = await stripe.checkout.sessions.create({
    customer_email: details.email,
    line_items: [
      {
        price_data: {
          currency: 'UAH',
          product_data: {
            name: details.name,
            description: details.description
          },
          unit_amount: details.amount * 100, // Цена в 0.01 грн
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    billing_address_collection: "auto",
    metadata: {
      orderId: details.orderId
    },
    success_url: process.env.NEXT_PUBLIC_STRIPE_CALLBACK_URL,
  });

  return {
    id: session.id,
    url: session.url
  }
}