"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is THISPATH?",
      answer: "THISPATH is an NFC-enabled digital identity and networking solution that allows you to instantly share contact information, verify credentials, and access the entire THISCORP ecosystem with a simple tap of your card.",
    },
    {
      question: "How does the NFC card work?",
      answer: "Simply tap your THISPATH card on any NFC-enabled smartphone, and your contact information, social profiles, and other details are instantly shared. No app downloads required for the recipient.",
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use bank-level encryption and blockchain technology to protect your data. You have full control over what information is shared and can update or revoke access at any time through your dashboard.",
    },
    {
      question: "Can I use THISPATH for my business?",
      answer: "Yes! We offer business solutions with team card management, analytics, access control, and custom integrations. Perfect for sales teams, events, and corporate operations.",
    },
    {
      question: "What other services does THISCORP offer?",
      answer: "Beyond THISPATH, we offer THISPAY (digital payments), THISPORT (delivery logistics), THISCARE (healthcare), THISENERGY (renewable energy), and THISACADEMY (education). All services are integrated with your single THISCORP identity.",
    },
    {
      question: "How do I get started?",
      answer: "Click the 'Get Started' button to create your account and order your NFC card. You'll receive your card within 5-7 business days and can activate it through our simple setup process.",
    },
    {
      question: "Do I need a special phone to use THISPATH?",
      answer: "Most modern smartphones (iPhone 7 and later, Android phones from 2016+) have built-in NFC capability. Recipients don't need any app - they just tap your card with their phone.",
    },
    {
      question: "Can I customize my card?",
      answer: "Yes! We offer custom branding options for businesses and individuals. Contact our sales team to discuss custom designs, logos, and bulk orders.",
    },
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-white">Frequently Asked </span>
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-white/70 text-lg">
            Everything you need to know about THISCORP and our services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-black border border-primary/20 rounded-xl overflow-hidden hover:border-primary/40 transition-colors duration-200"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-white font-semibold text-lg pr-8">
                  {faq.question}
                </span>
                <span
                  className={`text-primary text-2xl flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-5">
                  <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-white/70 mb-4">Still have questions?</p>
          <a
            href="mailto:contact@thiscorp.co"
            className="inline-block px-6 py-3 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 transition-all duration-200"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
}
