"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at TechFlow",
    avatar: "https://randomuser.me/api/portraits/women/48.jpg",
    content:
      "This platform transformed how we deploy applications. The speed and reliability are unmatched. Our team productivity increased by 40% in the first month.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Lead Developer at Innovate Labs",
    avatar: "https://randomuser.me/api/portraits/men/50.jpg",
    content:
      "Finally, a SaaS platform that just works. No more configuration headaches. The developer experience is phenomenal, and the support team is incredibly responsive.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "VP Engineering at CloudScale",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    content:
      "We migrated our entire infrastructure and couldn't be happier. The analytics and monitoring features give us complete visibility into our applications.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-accent to-chart-1 bg-clip-text text-transparent">10,000+ teams</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            See what developers and engineering leaders are saying about our platform
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-foreground/90 mb-6 leading-relaxed text-pretty">"{testimonial.content}"</p>

              {/* Author Info */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-border group-hover:border-accent/50 transition-colors"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>

              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-accent text-accent" />
            <span className="text-sm">4.9/5 Average Rating</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="text-sm">500+ Reviews</div>
          <div className="w-px h-4 bg-border" />
          <div className="text-sm">99.9% Customer Satisfaction</div>
        </div>
      </div>
    </section>
  )
}
