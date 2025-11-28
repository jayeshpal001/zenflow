"use client";

import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";



export default function Hero() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-background to-background/80 overflow-hidden">
      {/* Decorative grid background */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:80px_80px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
            <span className="text-accent-foreground font-bold">▲</span>
          </div>
          <span className="text-lg font-bold">ZenFlow</span>
        </div>

        <div className="hidden md:flex items-center gap-12">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">Platform</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">Pricing</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">Docs</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">Enterprise</a>
        </div>

        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
      </nav>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-12 py-20 md:py-32 max-w-7xl mx-auto text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8 backdrop-blur-sm">
          <span className="text-xs font-semibold text-accent">✨ NEW</span>
          <span className="text-xs text-muted-foreground">AI-powered deployment tools available now</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight mb-6">
          Build the future{" "}
          <span className="bg-gradient-to-r from-accent via-accent/80 to-primary bg-clip-text text-transparent">
            faster
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-balance leading-relaxed">
          Deploy production-ready applications in minutes. Scale globally with zero-config infrastructure and built-in
          performance optimizations.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row items-center gap-4 mb-16">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
            Start Building
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 border-border hover:bg-secondary/50 bg-transparent"
          >
            <Play className="w-4 h-4 mr-2 fill-current" /> Watch Demo
          </Button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full py-12 border-t border-border">
          <div className="flex flex-col items-center"><p className="text-3xl md:text-4xl font-bold mb-2">99.99%</p><p className="text-sm text-muted-foreground">Uptime SLA</p></div>
          <div className="flex flex-col items-center"><p className="text-3xl md:text-4xl font-bold mb-2">{"<"}100ms</p><p className="text-sm text-muted-foreground">Deploy time</p></div>
          <div className="flex flex-col items-center"><p className="text-3xl md:text-4xl font-bold mb-2">250+</p><p className="text-sm text-muted-foreground">Integrations</p></div>
        </div>
      </div>

   
    </div>
  );
}
