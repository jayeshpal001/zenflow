"use client";

import { Zap, Shield, Globe, Cpu, BarChart3, Code2 } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for performance out of the box with edge runtime and instant cache invalidation.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified infrastructure with end-to-end encryption and DDoS protection.",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description:
      "Deploy to 40+ regions worldwide with automatic geo-routing and CDN optimization.",
  },
  {
    icon: Cpu,
    title: "Auto Scaling",
    description:
      "Scale from zero to millions of users automatically without manual configuration.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description:
      "Monitor performance metrics, user behavior, and system health in real-time dashboards.",
  },
  {
    icon: Code2,
    title: "Developer First",
    description:
      "Built for modern workflows with Git integration, preview deployments, and CLI tools.",
  },
];

export default function FeatureCardsGrid() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <div
              key={i}
              className="group p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary group-hover:text-primary/90" />
              </div>

              <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
