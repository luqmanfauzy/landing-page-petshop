import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, Star, Heart, ArrowRight, Phone, MapPin, Mail, ChevronLeft, ChevronRight, Leaf, Truck, Shield, Headphones, ChevronDown } from 'lucide-react';

// ============================================
// DATA
// ============================================

const products = [
  { id: 1, name: "SofterWalk Harness", category: "Dog", price: 34.99, rating: 4.8, image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop", badge: "Best Seller", color: "purple" },
  { id: 2, name: "Organic Fish Treats", category: "Cat", price: 12.99, rating: 4.6, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop", badge: "Organic", color: "orange" },
  { id: 3, name: "Poop Bag Dispenser", category: "Dog", price: 8.99, rating: 4.7, image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop", badge: "New", color: "teal" },
  { id: 4, name: "Cat Scratching Post", category: "Cat", price: 45.99, rating: 4.5, image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=400&fit=crop", badge: null, color: "pink" },
  { id: 5, name: "Automatic Pet Feeder", category: "Dog", price: 79.99, rating: 4.9, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop", badge: "Hot", color: "purple" },
  { id: 6, name: "Premium Pet Collar", category: "Dog", price: 24.99, rating: 4.4, image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop", badge: null, color: "orange" },
  { id: 7, name: "Eco Cat Litter Box", category: "Cat", price: 39.99, rating: 4.6, image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop", badge: "Eco", color: "teal" },
  { id: 8, name: "Natural Dog Shampoo", category: "Dog", price: 18.99, rating: 4.8, image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop", badge: "Organic", color: "green" },
];

const categories = [
  { id: 1, name: "Cat", icon: "🐱", count: 40, bg: "bg-brand-pink/20" },
  { id: 2, name: "Dog", icon: "🐶", count: 40, bg: "bg-brand-orange/20" },
  { id: 3, name: "Collars", icon: "📿", count: 21, bg: "bg-brand-purple/20" },
  { id: 4, name: "Toys", icon: "🦴", count: 1, bg: "bg-brand-teal/20" },
  { id: 5, name: "Food", icon: "🥣", count: 40, bg: "bg-brand-yellow/30" },
  { id: 6, name: "Supplements", icon: "💊", count: 40, bg: "bg-brand-green/20" },
  { id: 7, name: "Human", icon: "🧑", count: 19, bg: "bg-brand-blue/20" },
];

const testimonials = [
  { id: 1, name: "Sarah Johnson", pet: "Golden Retriever Owner", text: "The quality of products here is amazing! My dog absolutely loves the eco-friendly toys.", rating: 5, avatar: "SJ" },
  { id: 2, name: "Mike Chen", pet: "Persian Cat Owner", text: "Fast delivery and excellent customer service. Love that every purchase donates to shelters!", rating: 5, avatar: "MC" },
  { id: 3, name: "Dewi Anggraini", pet: "Shiba Inu Owner", text: "Sustainable products that actually work. My pets and I couldn't be happier!", rating: 5, avatar: "DA" },
];

const features = [
  { icon: Leaf, title: "Eco-Friendly", desc: "Sustainable & durable pet gear", color: "bg-brand-green/15 text-brand-green" },
  { icon: Truck, title: "Fast Delivery", desc: "EU-wide delivery in 5 days", color: "bg-brand-orange/15 text-brand-orange" },
  { icon: Shield, title: "Quality Guarantee", desc: "Premium products for your pets", color: "bg-brand-purple/15 text-brand-purple" },
  { icon: Headphones, title: "24/7 Support", desc: "48h customer support", color: "bg-brand-teal/15 text-brand-teal" },
];

// ============================================
// COMPONENTS
// ============================================

const Navbar = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-cream-50/90 backdrop-blur-sm py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-orange rounded-xl flex items-center justify-center text-white text-lg">🐾</div>
            <span className="text-xl font-bold text-gray-800">Paws Boutique</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            {['Cat', 'Dog', 'Human', 'About Us', 'FAQs', 'Blog', 'Contact Us'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-sm text-gray-500">Eng</span>
            <span className="hidden md:inline text-sm text-gray-500 border-l border-gray-200 pl-3">USD</span>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600">
              <Search size={18} />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600 relative">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 bg-white rounded-2xl shadow-xl p-6 space-y-4">
            {['Cat', 'Dog', 'Human', 'About Us', 'FAQs', 'Blog', 'Contact Us'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="block text-gray-700 font-medium hover:text-brand-orange" onClick={() => setIsMenuOpen(false)}>
                {item}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative bg-cream-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-purple/10 rounded-full text-sm font-medium text-brand-purple mb-6">
              <span>📦</span> 24h Support · 48h Response
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-5">
              Good for Pets, <br/>
              <span className="text-brand-orange">Good for the Planet</span>
            </h1>
            <p className="text-lg text-gray-500 mb-2 font-medium">Love Your Pets. Love Earth.</p>
            <p className="text-gray-500 mb-8 max-w-lg leading-relaxed">
              Eco-friendly, durable pet gear delivered across the EU. Every purchase donates $4 to a pet shelter in need.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <button className="px-7 py-3.5 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Shop Now
              </button>
              <button className="px-7 py-3.5 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-gray-300 transition-all">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 flex-wrap">
              <div className="bg-white rounded-2xl px-5 py-3 shadow-sm border border-gray-100">
                <p className="text-2xl font-bold text-gray-900">12.2K+</p>
                <p className="text-gray-400 text-xs">Customers</p>
              </div>
              <div className="bg-white rounded-2xl px-5 py-3 shadow-sm border border-gray-100">
                <p className="text-2xl font-bold text-gray-900 flex items-center gap-1">5 <Star size={14} className="fill-brand-yellow text-brand-yellow" /></p>
                <p className="text-gray-400 text-xs">Star Rating</p>
              </div>
              <div className="bg-white rounded-2xl px-5 py-3 shadow-sm border border-gray-100">
                <p className="text-2xl font-bold text-gray-900">5 Days</p>
                <p className="text-gray-400 text-xs">Delivery</p>
              </div>
            </div>
          </div>

          {/* Right: Image */}
          <div className="hidden md:block relative">
            <div className="relative">
              <div className="absolute -top-8 -right-8 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-8 -left-8 w-56 h-56 bg-brand-purple/10 rounded-full blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=550&h=600&fit=crop" 
                alt="Happy dog"
                className="rounded-3xl shadow-xl relative z-10 w-full object-cover max-h-[480px]"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white px-4 py-3 rounded-2xl shadow-lg z-20 flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-green/20 rounded-full flex items-center justify-center text-xl">🌿</div>
              <div>
                <p className="font-bold text-gray-800 text-sm">$4 Donation</p>
                <p className="text-[11px] text-gray-400">Per sale to shelters</p>
              </div>
            </div>
            <div className="absolute -top-2 -right-2 bg-white px-4 py-3 rounded-2xl shadow-lg z-20 flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-yellow/20 rounded-full flex items-center justify-center text-xl">⭐</div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Top Rated</p>
                <p className="text-[11px] text-gray-400">12K+ happy pets</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L48 72C96 64 192 48 288 40C384 32 480 32 576 36C672 40 768 48 864 52C960 56 1056 56 1152 50C1248 44 1344 32 1392 26L1440 20V80H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

const Categories = () => {
  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-orange font-semibold text-sm mb-2 tracking-wide uppercase">Browse</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Popular Categories</h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-6">
          {categories.map((cat) => (
            <div key={cat.id} className="group cursor-pointer">
              <div className={`${cat.bg} rounded-2xl p-5 text-center hover:shadow-md transition-all duration-300 group-hover:-translate-y-1`}>
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <h3 className="font-semibold text-gray-800 text-sm">{cat.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{cat.count} Items</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product, onAddToCart }) => {
  const [isLiked, setIsLiked] = useState(false);

  const colorMap = {
    purple: 'bg-brand-purple text-white',
    orange: 'bg-brand-orange text-white',
    teal: 'bg-brand-teal text-white',
    pink: 'bg-brand-pink text-white',
    green: 'bg-brand-green text-white',
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 group">
      <div className="relative overflow-hidden bg-cream-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <div className={`absolute top-3 left-3 px-2.5 py-1 ${colorMap[product.color] || 'bg-brand-orange text-white'} text-xs font-bold rounded-lg`}>
            {product.badge}
          </div>
        )}
        <button 
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all"
        >
          <Heart size={14} className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
        </button>
      </div>
      <div className="p-5">
        <p className="text-xs text-gray-400 font-medium mb-1">{product.category}</p>
        <h3 className="font-semibold text-gray-800 mb-2">{product.name}</h3>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={i < Math.floor(product.rating) ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-200'} />
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.rating})</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</p>
          <button 
            onClick={() => onAddToCart(product)}
            className="w-9 h-9 bg-gray-900 rounded-xl flex items-center justify-center text-white hover:bg-brand-orange transition-colors"
          >
            <ShoppingCart size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Catalog = ({ onAddToCart }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Dog', 'Cat', 'Treats', 'Accessories', 'Grooming'];

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <section id="shop" className="py-20 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <p className="text-brand-orange font-semibold text-sm mb-2 tracking-wide uppercase">Shop</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Trending Products</h2>
            <p className="text-gray-400 mt-3 max-w-lg">Trending choices pets can't resist — crafted for joy, durability, and all-day adventures.</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeFilter === filter 
                    ? 'bg-gray-900 text-white shadow-md' 
                    : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-7 py-3.5 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all inline-flex items-center gap-2">
            View All Collection <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

const PromoBanner = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-brand-orange via-brand-orange to-amber-500 rounded-3xl p-8 md:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/10 rounded-full translate-y-1/3 -translate-x-1/4"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-xs font-medium mb-4">
                🌿 Every purchase → $4 donation to a pet shelter
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Get 30% Off <br/>Your First Order</h2>
              <p className="text-white/80 max-w-md">Sign up now and enjoy exclusive deals on sustainable pet products</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="px-5 py-3.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:bg-white/30 min-w-[260px] text-sm"
              />
              <button className="px-7 py-3.5 bg-white text-brand-orange rounded-xl font-bold hover:bg-cream-50 transition-all shadow-lg whitespace-nowrap text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-purple font-semibold text-sm mb-2 tracking-wide uppercase">Why Us</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose Paws Boutique?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className={`w-14 h-14 ${feat.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <feat.icon size={24} />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{feat.title}</h3>
              <p className="text-gray-400 text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-teal font-semibold text-sm mb-2 tracking-wide uppercase">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Pet Parents Say</h2>
        </div>
        
        <div className="relative max-w-3xl mx-auto">
          <div className="bg-cream-50 rounded-3xl p-8 md:p-12 text-center border border-gray-100">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-brand-yellow text-brand-yellow" />
              ))}
            </div>
            <p className="text-lg md:text-xl text-gray-600 italic mb-8 leading-relaxed">
              "{testimonials[current].text}"
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold text-sm">
                {testimonials[current].avatar}
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-sm">{testimonials[current].name}</p>
                <p className="text-gray-400 text-xs">{testimonials[current].pet}</p>
              </div>
            </div>
          </div>
          
          <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-8 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-500 hover:text-gray-800 hover:shadow-lg transition-all border border-gray-100">
            <ChevronLeft size={18} />
          </button>
          <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-8 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-500 hover:text-gray-800 hover:shadow-lg transition-all border border-gray-100">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top banner */}
        <div className="bg-brand-orange/20 border border-brand-orange/30 rounded-2xl p-6 mb-12 text-center">
          <p className="text-brand-orange font-semibold text-sm">🌿 Every purchase → $4 donation to a pet shelter</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-brand-orange rounded-xl flex items-center justify-center text-lg">🐾</div>
              <span className="text-xl font-bold">Paws Boutique</span>
            </div>
            <p className="text-gray-400 text-sm mb-5 leading-relaxed">Sustainable pet products for happy pets and a healthy planet.</p>
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a key={social} href="#" className="w-9 h-9 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-brand-orange transition-colors">
                  <span className="text-xs capitalize">{social[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-sm mb-5 uppercase tracking-wide">Shop</h3>
            <ul className="space-y-3">
              {['Cat Products', 'Dog Products', 'Human Gear', 'New Arrivals', 'Best Sellers'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 text-sm hover:text-brand-orange transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-sm mb-5 uppercase tracking-wide">Company</h3>
            <ul className="space-y-3">
              {['About Us', 'Blog', 'FAQs', 'Contact Us', 'Careers'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 text-sm hover:text-brand-orange transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-sm mb-5 uppercase tracking-wide">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <MapPin size={16} className="text-brand-orange shrink-0" />
                123 Pet Street, Amsterdam
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={16} className="text-brand-orange shrink-0" />
                +31 20 123 4567
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={16} className="text-brand-orange shrink-0" />
                hello@pawsboutique.com
              </li>
            </ul>
            <div className="flex gap-3 mt-5">
              <div className="bg-gray-800 rounded-lg px-3 py-1.5 text-xs text-gray-400 font-medium">Visa</div>
              <div className="bg-gray-800 rounded-lg px-3 py-1.5 text-xs text-gray-400 font-medium">Mastercard</div>
              <div className="bg-gray-800 rounded-lg px-3 py-1.5 text-xs text-gray-400 font-medium">PayPal</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">Paws Boutique © 2026. All Rights Reserved.</p>
          <div className="flex gap-5 text-xs text-gray-500">
            <a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// MAIN APP
// ============================================

const PetShopLandingPage = () => {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (product) => {
    setCartCount(prev => prev + 1);
    console.log(`Added ${product.name} to cart`);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar cartCount={cartCount} />
      <Hero />
      <Categories />
      <Catalog onAddToCart={addToCart} />
      <WhyChooseUs />
      <PromoBanner />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default PetShopLandingPage;
