"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [selectedImage, setSelectedImage] = useState('/product-1.jpeg');
  
  const productImages = [
    '/product-1.jpeg',
    '/product-2.jpeg',
    '/product-3.jpeg',
    '/product-4.jpeg'
  ];

  const benefits = [
    {
      icon: "⚡",
      title: "Instant Control",
      description: "No lag, no delays—adjust temperature and settings in milliseconds."
    },
    {
      icon: "🎯",
      title: "Universal Compatibility",
      description: "Works seamlessly with all leading AC brands and models."
    },
    {
      icon: "🔋",
      title: "Long-Lasting Power",
      description: "Advanced battery technology keeps your remote working for months."
    },
    {
      icon: "💪",
      title: "Durable & Reliable",
      description: "Built tough to withstand daily use and last for years."
    }
  ];

  const testimonials = [
    {
      quote: "Finally, a remote that actually works without frustration. AC Remote gave me back control over my home's comfort. Highly recommend!",
      name: "Priya",
      location: "Mumbai",
      rating: 5
    },
    {
      quote: "Best investment for my rental properties. Tenants love the instant response, and I love the budget-friendly price. Total game-changer.",
      name: "Rahul",
      location: "Delhi",
      rating: 5
    },
    {
      quote: "Simple, effective, and it actually lasts. No gimmicks, just solid performance. This is exactly what I was looking for.",
      name: "Anita",
      location: "Ahmedabad",
      rating: 5
    }
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Unbox & Install",
      description: "Insert batteries and you're ready. No setup, no syncing required."
    },
    {
      step: "02",
      title: "Point & Control",
      description: "Aim at your AC unit and press. Instant response, every single time."
    },
    {
      step: "03",
      title: "Enjoy Comfort",
      description: "Fine-tune your temperature, mode, and fan speed with precision."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-lg border-b border-[#00ff41]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#00ff41] to-[#0099ff] flex items-center justify-center font-bold text-[#0a0a0a] text-xl">
              AC
            </div>
            <span className="text-xl font-bold tracking-tight">AC Remote</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#product" className="text-sm hover:text-[#00ff41] transition-colors">Product</a>
            <a href="#benefits" className="text-sm hover:text-[#00ff41] transition-colors">Benefits</a>
            <a href="#reviews" className="text-sm hover:text-[#00ff41] transition-colors">Reviews</a>
          </div>
          <Link 
            href="/checkout"
            className="bg-gradient-to-r from-[#00ff41] to-[#0099ff] text-[#0a0a0a] px-6 py-2.5 font-bold text-sm hover:shadow-[0_0_20px_rgba(0,255,65,0.5)] transition-all duration-300"
            style={{ borderRadius: '4px' }}
          >
            Shop Now
          </Link>
        </div>
      </nav>

      {/* Hero Section - Full Bleed with Animated Orbs */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 hero-section">
        {/* Animated Gradient Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="orb-1"></div>
          <div className="orb-2"></div>
          <div className="orb-3"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 hero-text">
            <div className="inline-block bg-[#00ff41]/10 border border-[#00ff41] px-4 py-2 text-[#00ff41] text-sm font-bold">
              10,000+ Happy Customers
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight">
              Control Your<br/>
              <span className="text-[#00ff41]">Comfort</span><br/>
              Instantly
            </h1>
            <p className="text-lg text-gray-400 max-w-xl">
              Smart AC remote that puts effortless temperature control at your fingertips. Experience instant cooling comfort, every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/checkout"
                className="bg-gradient-to-r from-[#00ff41] to-[#0099ff] text-[#0a0a0a] px-8 py-4 font-bold text-lg hover:shadow-[0_0_30px_rgba(0,255,65,0.6)] transition-all duration-300 text-center"
                style={{ borderRadius: '4px' }}
              >
                Shop Now
              </Link>
              <a 
                href="#how-it-works"
                className="border-2 border-[#00ff41] text-[#00ff41] px-8 py-4 font-bold text-lg hover:bg-[#00ff41]/10 transition-all duration-300 text-center"
                style={{ borderRadius: '4px' }}
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative hero-image">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00ff41]/20 to-[#ff0080]/20 blur-3xl"></div>
            <img 
              src="/product-1.jpeg" 
              alt="AC Remote Pro" 
              className="relative z-10 w-full h-auto drop-shadow-[0_0_50px_rgba(0,255,65,0.3)]"
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#00ff41] rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#00ff41] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 relative how-section">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00ff41]/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">How It <span className="text-[#00ff41]">Works</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Simple, instant, reliable. Three steps to total comfort control.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, index) => (
              <div 
                key={index}
                className="relative p-8 backdrop-blur-sm bg-white/5 border border-[#00ff41]/30 hover:border-[#00ff41] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,65,0.2)]"
                style={{ 
                  borderRadius: '4px',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="text-7xl font-bold text-[#00ff41]/20 mb-4">{item.step}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section id="product" className="py-24 px-6 bg-gradient-to-b from-[#0a0a0a] to-[#111111] product-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Image Gallery */}
            <div className="space-y-6">
              <div className="relative aspect-square bg-white/5 backdrop-blur-sm border border-[#00ff41]/30 overflow-hidden" style={{ borderRadius: '4px' }}>
                <img 
                  src={selectedImage} 
                  alt="AC Remote Pro" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-square bg-white/5 backdrop-blur-sm border-2 transition-all duration-300 overflow-hidden ${
                      selectedImage === img 
                        ? 'border-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.4)]' 
                        : 'border-[#00ff41]/30 hover:border-[#00ff41]/60'
                    }`}
                    style={{ borderRadius: '4px' }}
                  >
                    <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <div className="text-sm text-[#00ff41] font-bold mb-2">HOME APPLIANCES ACCESSORIES</div>
                <h1 className="text-4xl md:text-5xl font-bold mb-3">AC Remote Pro</h1>
                <p className="text-xl text-[#0099ff] font-bold mb-4">Master your comfort, effortlessly.</p>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-[#00ff41]">
                    {'★'.repeat(5)}
                  </div>
                  <span className="text-gray-400">(247 reviews)</span>
                </div>
              </div>

              <div className="py-6 border-y border-[#00ff41]/20">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-5xl font-bold text-[#00ff41]">₹499</span>
                  <span className="text-2xl text-gray-500 line-through">₹999</span>
                  <span className="bg-[#ff0080] text-white px-3 py-1 text-sm font-bold" style={{ borderRadius: '4px' }}>
                    SAVE 50%
                  </span>
                </div>
                <p className="text-sm text-gray-400">Inclusive of all taxes</p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  The ultimate remote that transforms how you control your AC. Precision buttons, rapid response, rock-solid reliability—all at a price that won't break the bank. Compatible with all major AC brands, works instantly every single time.
                </p>

                <div className="grid grid-cols-2 gap-4 py-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Material</div>
                    <div className="font-bold">High-grade ABS Plastic</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Compatibility</div>
                    <div className="font-bold">All Major AC Brands</div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 py-4">
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Comprehensive AC function control</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Clear LCD display for settings</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Ergonomic design for comfortable grip</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-[#00ff41]">✓</span>
                  <span>Genuine Blue Star brand compatibility</span>
                </div>
              </div>

              <Link 
                href="/checkout"
                className="block w-full bg-gradient-to-r from-[#00ff41] to-[#0099ff] text-[#0a0a0a] px-8 py-5 font-bold text-lg text-center hover:shadow-[0_0_40px_rgba(0,255,65,0.6)] transition-all duration-300"
                style={{ borderRadius: '4px' }}
              >
                Buy Now
              </Link>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center p-4 bg-white/5 backdrop-blur-sm border border-[#00ff41]/20" style={{ borderRadius: '4px' }}>
                  <div className="text-2xl mb-2">🚚</div>
                  <div className="text-xs text-gray-400">Free Delivery</div>
                </div>
                <div className="text-center p-4 bg-white/5 backdrop-blur-sm border border-[#00ff41]/20" style={{ borderRadius: '4px' }}>
                  <div className="text-2xl mb-2">↩️</div>
                  <div className="text-xs text-gray-400">Easy Returns</div>
                </div>
                <div className="text-center p-4 bg-white/5 backdrop-blur-sm border border-[#00ff41]/20" style={{ borderRadius: '4px' }}>
                  <div className="text-2xl mb-2">🔒</div>
                  <div className="text-xs text-gray-400">Secure Payment</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section id="benefits" className="py-24 px-6 relative benefits-section">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0099ff]/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">Why Choose <span className="text-[#00ff41]">AC Remote</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Built for performance. Priced for everyone. Designed to last.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex gap-6 p-8 backdrop-blur-sm bg-white/5 border border-[#0099ff]/30 hover:border-[#0099ff] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,153,255,0.2)]"
                style={{ 
                  borderRadius: '4px',
                  animationDelay: `${index * 0.15}s`
                }}
              >
                <div className="text-5xl">{benefit.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="reviews" className="py-24 px-6 bg-[#111111] testimonials-section">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">What Our <span className="text-[#ff0080]">Customers</span> Say</h2>
            <p className="text-gray-400 text-lg">Real reviews from real people who made the switch.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-8 backdrop-blur-sm bg-white/5 border border-[#ff0080]/30 hover:border-[#ff0080] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,0,128,0.2)]"
                style={{ 
                  borderRadius: '4px',
                  animationDelay: `${index * 0.2}s`
                }}
              >
                <div className="flex text-[#ff0080] mb-4">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="border-t border-[#ff0080]/20 pt-4">
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden cta-section">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00ff41]/10 via-[#0099ff]/10 to-[#ff0080]/10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Ready to Take <span className="text-[#00ff41]">Control</span>?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join 10,000+ satisfied customers who upgraded their comfort. Instant control, unbeatable price.
          </p>
          <Link 
            href="/checkout"
            className="inline-block bg-gradient-to-r from-[#00ff41] to-[#0099ff] text-[#0a0a0a] px-12 py-5 font-bold text-xl hover:shadow-[0_0_40px_rgba(0,255,65,0.6)] transition-all duration-300"
            style={{ borderRadius: '4px' }}
          >
            Buy Now - ₹499
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-[#00ff41]/20 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#00ff41] to-[#0099ff] flex items-center justify-center font-bold text-[#0a0a0a] text-xl">
                  AC
                </div>
                <span className="text-xl font-bold">AC Remote</span>
              </div>
              <p className="text-gray-400 max-w-md">
                AC Remote empowers you to control your comfort instantly, reliably, and affordably.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-[#00ff41]">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#product" className="hover:text-[#00ff41] transition-colors">Product</a></li>
                <li><a href="#benefits" className="hover:text-[#00ff41] transition-colors">Benefits</a></li>
                <li><a href="#reviews" className="hover:text-[#00ff41] transition-colors">Reviews</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-[#00ff41]">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#00ff41] transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-[#00ff41] transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-[#00ff41] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#00ff41]/20 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2024 AC Remote. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}