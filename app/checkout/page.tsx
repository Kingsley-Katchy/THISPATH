"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { getSiteSettings, CardOptions, PaystackSettings } from "@/lib/config";

declare global {
  interface Window {
    PaystackPop: any;
  }
}

export default function Checkout() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [quantity, setQuantity] = useState(10);
  const [selectedCard, setSelectedCard] = useState("premium");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("paystack");
  const [cardOptions, setCardOptions] = useState<CardOptions>({
    standard: { name: "Standard NFC Card", price: 25, description: "Basic NFC card with digital identity" },
    premium: { name: "Premium NFC Card", price: 50, description: "Advanced features + custom branding" },
    enterprise: { name: "Enterprise Bundle", price: 100, description: "Bulk pricing + dedicated support" },
  });
  const [paystackSettings, setPaystackSettings] = useState<PaystackSettings>({
    publicKey: "",
    enabled: false,
  });
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    phone: "",
    industry: "",
    address: "",
  });

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!loading && !user) {
      router.push("/login?redirect=/checkout");
    }
  }, [user, loading, router]);

  useEffect(() => {
    let cancelled = false;
    getSiteSettings().then(({ cardOptions, paystack }) => {
      if (cancelled) return;
      setCardOptions(cardOptions);
      setPaystackSettings(paystack);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const currentCard = cardOptions[selectedCard as keyof typeof cardOptions];
  const subtotal = currentCard ? currentCard.price * quantity : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = () => {
    if (!formData.businessName || !formData.email || !formData.phone || !formData.industry || !formData.address) {
      alert("Please fill in all business information fields");
      return;
    }

    if (selectedPaymentMethod === "paystack" && paystackSettings.enabled) {
      handlePaystackPayment();
    } else {
      handleEmailSubmission();
    }
  };

  const handlePaystackPayment = async () => {
    if (typeof window !== "undefined" && !window.PaystackPop) {
      const script = document.createElement("script");
      script.src = "https://js.paystack.co/v1/inline.js";
      document.head.appendChild(script);

      script.onload = () => {
        initiatePaystackPayment();
      };
    } else {
      initiatePaystackPayment();
    }
  };

  const initiatePaystackPayment = () => {
    if (!window.PaystackPop) {
      alert("Payment gateway is currently unavailable. Please try the email contact option.");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: paystackSettings.publicKey,
      email: formData.email,
      amount: Math.round(total * 100),
      ref: `NFCCARD-${Date.now()}`,
      onClose: () => {
        alert("Payment window closed.");
      },
      onSuccess: (response: any) => {
        console.log("Payment successful:", response);
        alert(`✓ Payment successful! Reference: ${response.reference}\n\nWe'll process your order shortly.`);
      },
    });
    handler.openIframe();
  };

  const handleEmailSubmission = () => {
    const subject = `NFC Card Order - ${formData.businessName}`;
    const body = `Order Details:
Business Name: ${formData.businessName}
Email: ${formData.email}
Phone: ${formData.phone}
Industry: ${formData.industry}
Address: ${formData.address}

Product: ${currentCard?.name}
Quantity: ${quantity} units
Unit Price: $${currentCard?.price}
Subtotal: $${subtotal.toFixed(2)}
Tax (10%): $${tax.toFixed(2)}
Total: $${total.toFixed(2)}`;

    window.location.href = `mailto:contact@thiscorp.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  // Show loading screen while checking authentication
  if (loading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-lg">Verifying authentication...</p>
        </div>
      </main>
    );
  }

  // Redirect to login if not authenticated (this should trigger from useEffect)
  if (!user) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-white text-lg">Redirecting to login...</p>
        </div>
      </main>
    );
  }

  if (!currentCard) {
    return (
      <main className="min-h-screen bg-black">
        <Navigation />
        <div className="pt-32 pb-20 px-4">
          <p className="text-white text-center">Loading prices...</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black">
      <Navigation />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-white">Order Your </span>
              <span className="text-gradient glow">THISPATH NFC Cards</span>
            </h1>
            <p className="text-white/70 text-lg">
              Get your THISPATH digital identity cards and join the revolution
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Select Your Card</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(cardOptions).map(([key, card]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedCard(key)}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedCard === key
                            ? "border-primary bg-primary/10"
                            : "border-primary/30 hover:border-primary/50"
                        }`}
                      >
                        <h3 className="font-bold text-white">{card.name}</h3>
                        <p className="text-sm text-white/70 mt-1">{card.description}</p>
                        <p className="text-primary font-bold mt-3">${card.price}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Quantity</h2>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 px-4 py-2 bg-black border border-primary/30 rounded-lg text-white text-center"
                      min="1"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Business Information</h2>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="businessName"
                      placeholder="Business Name"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                    />
                    <select
                      name="industry"
                      value={formData.industry}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white focus:border-primary outline-none transition"
                    >
                      <option value="">Select Industry</option>
                      <option value="retail">Retail</option>
                      <option value="tech">Technology</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="finance">Finance</option>
                      <option value="logistics">Logistics</option>
                      <option value="other">Other</option>
                    </select>
                    <input
                      type="text"
                      name="address"
                      placeholder="Business Address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-primary/30 rounded-lg text-white placeholder:text-white/50 focus:border-primary outline-none transition"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-white mb-6">Payment Method</h2>
                  <div className="space-y-3">
                    {paystackSettings.enabled && (
                      <label className="p-4 border-2 border-primary/30 rounded-lg cursor-pointer hover:border-primary/50 transition flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          value="paystack"
                          checked={selectedPaymentMethod === "paystack"}
                          onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className="font-semibold text-white">Paystack</p>
                          <p className="text-white/70 text-sm">Secure payment via Paystack</p>
                        </div>
                      </label>
                    )}
                    <label className="p-4 border-2 border-primary/30 rounded-lg cursor-pointer hover:border-primary/50 transition flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        value="email"
                        checked={selectedPaymentMethod === "email"}
                        onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                        className="w-4 h-4"
                      />
                      <div>
                        <p className="font-semibold text-white">Contact Us</p>
                        <p className="text-white/70 text-sm">We'll follow up with payment details</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-6 sticky top-32">
                <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="pb-4 border-b border-white/10">
                    <p className="text-white/70 text-sm mb-1">Product</p>
                    <p className="text-white font-semibold">{currentCard.name}</p>
                  </div>

                  <div className="pb-4 border-b border-white/10">
                    <p className="text-white/70 text-sm mb-1">Quantity</p>
                    <p className="text-white font-semibold">{quantity} units</p>
                  </div>

                  <div className="pb-4 border-b border-white/10">
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70">Unit Price</span>
                      <span className="text-white">${currentCard.price}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70">Subtotal</span>
                      <span className="text-white">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Tax (10%)</span>
                      <span className="text-white">${tax.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/10 border border-primary/50 rounded-lg p-4 mb-6">
                  <p className="text-white/70 text-sm mb-1">Total Amount</p>
                  <p className="text-3xl font-bold text-primary">${total.toFixed(2)}</p>
                </div>

                <button
                  type="button"
                  onClick={handlePayment}
                  className="w-full px-6 py-4 bg-primary text-black font-bold rounded-lg hover:bg-primary/90 transition-all duration-200 border-glow shadow-lg shadow-primary/50"
                >
                  Proceed to Payment
                </button>

                <p className="text-white/50 text-xs mt-4 text-center">
                  Secure checkout powered by THISCORP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
