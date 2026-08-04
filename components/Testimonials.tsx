"use client";

import { useState } from "react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "THISCORP has completely transformed how our sales team networks at events. The instant contact sharing is a game-changer.",
      author: "Sarah Okonkwo",
      role: "Sales Director",
      company: "TechVentures Nigeria",
    },
    {
      quote: "The NFC cards are sleek, professional, and incredibly easy to use. Our clients love how modern and tech-forward we appear.",
      author: "James Mensah",
      role: "CEO",
      company: "Accra Digital Solutions",
    },
    {
      quote: "THISPORT has made deliveries so much easier for our e-commerce business. Real-time tracking and verified drivers give us peace of mind.",
      author: "Amara Dlamini",
      role: "Operations Manager",
      company: "AfriShop Online",
    },
    {
      quote: "The integration across all THISCORP services is seamless. One identity for everything - that's the future of digital Africa.",
      author: "Kofi Asante",
      role: "Product Manager",
      company: "FinTech Ghana",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">What Our </span>
            <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Join thousands of satisfied users and businesses across Africa.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-12 md:p-16">
            {/* Quote */}
            <div className="text-6xl text-primary/30 mb-6">"</div>
            <p className="text-white text-xl md:text-2xl leading-relaxed mb-8">
              {testimonials[currentIndex].quote}
            </p>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-lg">
                  {testimonials[currentIndex].author}
                </p>
                <p className="text-primary text-sm">
                  {testimonials[currentIndex].role}
                </p>
                <p className="text-white/60 text-sm">
                  {testimonials[currentIndex].company}
                </p>
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <button
                  onClick={prev}
                  className="w-12 h-12 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition-all duration-200 flex items-center justify-center"
                  aria-label="Previous testimonial"
                >
                  ←
                </button>
                <button
                  onClick={next}
                  className="w-12 h-12 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition-all duration-200 flex items-center justify-center"
                  aria-label="Next testimonial"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
