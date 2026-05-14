"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 499,
          currency: 'INR',
          customerDetails: formData
        }),
      });

      const order = await response.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_1DP5mmOlF5G5ag',
        amount: order.amount,
        currency: order.currency,
        name: 'AC Remote',
        description: 'AC Remote Pro Purchase',
        order_id: order.id,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#00ff41',
        },
        handler: function (response: any) {
          alert('Payment successful! Order ID: ' + response.razorpay_payment_id);
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="border-b border-[#00ff41]/20 bg-[#0a0a0a]/90 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00ff41] to-[#0099ff] flex items-center justify-center font-bold text-[#0a0a0a] text-xl">
              AC
            </div>
            <span className="text-xl font-bold tracking-tight">AC Remote</span>
          </Link>
          <Link 
            href="/"
            className="text-sm text-gray-400 hover:text-[#00ff41] transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Checkout Form */}
          <div>
            <h1 className="text-5xl font-bold mb-2">Checkout</h1>
            <p className="text-gray-400 mb-8">Complete your order details</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold mb-2 text-[#00ff41]">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-[#00ff41]/30 px-4 py-3 focus:outline-none focus:border-[#00ff41] transition-colors text-white"
                  style={{ borderRadius: '4px' }}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold mb-2 text-[#00ff41]">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-[#00ff41]/30 px-4 py-3 focus:outline-none focus:border-[#00ff41] transition-colors text-white"
                  style={{ borderRadius: '4px' }}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold mb-2 text-[#00ff41]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-[#00ff41]/30 px-4 py-3 focus:outline-none focus:border-[#00ff41] transition-colors text-white"
                  style={{ borderRadius: '4px' }}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label htmlFor="address" className="block text-sm font-bold mb-2 text-[#00ff41]">
                  Delivery Address *
                </label>
                <textarea
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-white/5 border border-[#00ff41]/30 px-4 py-3 focus:outline-none focus:border-[#00ff41] transition-colors text-white resize-none"
                  style={{ borderRadius: '4px' }}
                  placeholder="House no., Street, Area"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-sm font-bold mb-2 text-[#00ff41]">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-[#00ff41]/30 px-4 py-3 focus:outline-none focus:border-[#00ff41] transition-colors text-white"
                    style={{ borderRadius: '4px' }}
                    placeholder="City"
                  />
                </div>

                <div>
                  <label htmlFor="pincode" className="block text-sm font-bold mb-2 text-[#00ff41]">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    id="pincode"
                    name="pincode"
                    required
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-[#00ff41]/30 px-4 py-3 focus:outline-none focus:border-[#00ff41] transition-colors text-white"
                    style={{ borderRadius: '4px' }}
                    placeholder="400001"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#00ff41] to-[#0099ff] text-[#0a0a0a] px-8 py-4 font-bold text-lg hover:shadow-[0_0_30px_rgba(0,255,65,0.6)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ borderRadius: '4px' }}
              >
                {loading ? 'Processing...' : 'Proceed to Payment'}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="backdrop-blur-sm bg-white/5 border border-[#00ff41]/30 p-8 sticky top-24" style={{ borderRadius: '4px' }}>
              <h2 className="text-3xl font-bold mb-6">Order Summary</h2>

              <div className="flex gap-4 mb-6 pb-6 border-b border-[#00ff41]/20">
                <img 
                  src="/product-1.jpeg" 
                  alt="AC Remote Pro" 
                  className="w-24 h-24 object-cover border border-[#00ff41]/30"
                  style={{ borderRadius: '4px' }}
                />
                <div className="flex-1">
                  <h3 className="font-bold mb-1">AC Remote Pro</h3>
                  <p className="text-sm text-gray-400">Quantity: 1</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>₹999</span>
                </div>
                <div className="flex justify-between text-[#00ff41] font-bold">
                  <span>Discount (50%)</span>
                  <span>-₹500</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery</span>
                  <span className="text-[#00ff41]">FREE</span>
                </div>
              </div>

              <div className="border-t border-[#00ff41]/20 pt-6 mb-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-xl font-bold">Total</span>
                  <span className="text-4xl font-bold text-[#00ff41]">₹499</span>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Free delivery within 3-5 days</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Easy returns within 7 days</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Secure payment via Razorpay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}