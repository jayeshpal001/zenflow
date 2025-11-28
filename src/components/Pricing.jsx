"use client";

import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Pricing() {
  const pricingTiers = [
    {
      name: "Starter",
      price: "0",
      description: "Perfect for trying out our platform",
      features: ["Up to 3 team members", "5 GB storage", "Basic analytics", "Email support", "API access"],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      price: "49",
      description: "For growing teams and businesses",
      features: [
        "Up to 25 team members",
        "100 GB storage",
        "Advanced analytics",
        "Priority support",
        "API access",
        "Custom integrations",
        "Advanced security",
        "99.9% uptime SLA",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale organizations",
      features: [
        "Unlimited team members",
        "Unlimited storage",
        "Custom analytics",
        "24/7 dedicated support",
        "API access",
        "Custom integrations",
        "Enterprise security",
        "99.99% uptime SLA",
        "Custom contracts",
        "On-premise deployment",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  return (
    <section className="relative w-full py-24 px-4 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Simple,{" "}
            <span className="bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">
              transparent pricing
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Choose the perfect plan for your needs. Always know what you'll pay.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-xl border bg-card/50 backdrop-blur-sm p-8 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 ${
                tier.popular
                  ? "border-accent shadow-lg shadow-accent/20 scale-105"
                  : "border-border hover:border-accent/50"
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-accent to-chart-1 text-accent-foreground text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>

              {/* Price */}
              <div className="mb-8">
                {tier.price === "Custom" ? (
                  <div className="text-4xl font-bold">{tier.price}</div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">${tier.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <Button
                className={`w-full mb-8 ${
                  tier.popular ? "bg-gradient-to-r from-accent to-chart-1 hover:opacity-90" : ""
                }`}
                variant={tier.popular ? "default" : "outline"}
              >
                {tier.cta}
              </Button>

              {/* Features List */}
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  )
}
