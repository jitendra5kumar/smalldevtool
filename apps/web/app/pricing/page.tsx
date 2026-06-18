import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | SmallDevTool",
  description: "Choose a SmallDevTool plan for free online tools, faster workflows, and team features.",
  alternates: {
    canonical: "/pricing"
  },
  openGraph: {
    title: "Pricing | SmallDevTool",
    description: "Simple SmallDevTool plans for individuals, power users, and teams.",
    type: "website",
    url: "https://smalldevtool.com/pricing"
  }
};

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Best for individual usage and lightweight daily workflows.",
    features: ["Unlimited basic tools", "Standard processing speed", "Community support"]
  },
  {
    name: "Pro",
    price: "$12/mo",
    description: "For power users who need faster workflows and richer output controls.",
    features: ["Priority processing", "Advanced file limits", "Saved history and presets"]
  },
  {
    name: "Business",
    price: "$39/mo",
    description: "For teams operating high-volume workflows with collaboration needs.",
    features: ["Team seats and roles", "Shared workspaces", "Priority email support"]
  }
];

export default function PricingPage() {
  return (
    <main className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-md">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Pricing</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Simple plans for every workflow</h1>
        <p className="mt-3 max-w-3xl text-slate-600">Choose a plan that matches your team size and processing volume.</p>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-md">
            <h2 className="text-lg font-semibold text-slate-900">{plan.name}</h2>
            <p className="mt-1 text-3xl font-semibold text-slate-900">{plan.price}</p>
            <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
            <ul className="mt-4 space-y-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                  <Check className="h-4 w-4 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
