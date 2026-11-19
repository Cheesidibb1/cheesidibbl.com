import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

const products = {
  "starter-kit": {
    name: "Starter Kit",
    description: "A practical bundle of design prompts, project checklists, and starter assets.",
    price: 2900,
  },
  "studio-bundle": {
    name: "Studio Bundle",
    description: "Everything needed to launch a polished portfolio project or digital product sprint.",
    price: 7900,
  },
  "custom-build": {
    name: "Custom Build",
    description: "A one-off consulting package for product strategy, UI polish, and launch planning.",
    price: 14900,
  },
} as const;

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export async function POST(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured. Set STRIPE_SECRET_KEY in your environment." },
      { status: 500 }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      productId?: keyof typeof products;
      email?: string;
    };

    const productId = body.productId ?? "studio-bundle";
    const product = products[productId];

    if (!product) {
      return NextResponse.json({ error: "Unknown product selected." }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: body.email || undefined,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.price,
          },
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/store/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/store/cancel`,
      metadata: {
        productId,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create a checkout session.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
