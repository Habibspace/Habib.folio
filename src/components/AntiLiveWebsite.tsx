import React, { useState } from 'react';
import {
  Search,
  User,
  ShoppingBag,
  ArrowRight,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
  Check,
  ChevronRight,
  Sparkles,
  Sliders,
  Heart,
  X,
  Plus
} from 'lucide-react';
import customSofaBanner from '../assets/images/custom_sofa_banner_1790192144337.jpg';
import elevateSpaceBanner from '../assets/images/elevate_space_banner_1790192480831.jpg';

interface AntiLiveWebsiteProps {
  onBackToCaseStudy?: () => void;
  isEmbedded?: boolean;
}

export const AntiLiveWebsite: React.FC<AntiLiveWebsiteProps> = ({
  onBackToCaseStudy,
  isEmbedded = false,
}) => {
  const [activeNav, setActiveNav] = useState('Home');
  const [cartCount, setCartCount] = useState(2);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (name: string) => {
    setCartCount((prev) => prev + 1);
    showToast(`Added "${name}" to your cart!`);
  };

  const categories = [
    {
      name: 'Living Room',
      items: '32 Items',
      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Bedroom',
      items: '24 Items',
      img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Dining Room',
      items: '18 Items',
      img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Office',
      items: '20 Items',
      img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop',
    },
    {
      name: 'Outdoor',
      items: '15 Items',
      img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const featuredProducts = [
    {
      id: 'f1',
      name: 'Modern Armchair',
      category: 'Living Room',
      price: '$199.00',
      badge: 'New',
      badgeColor: 'bg-[#0D3B36] text-white',
      img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'f2',
      name: 'Wooden Sideboard',
      category: 'Storage',
      price: '$249.00',
      badge: null,
      img: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'f3',
      name: 'Dining Table Set',
      category: 'Dining Room',
      price: '$599.00',
      oldPrice: '$699.00',
      badge: 'Sale',
      badgeColor: 'bg-[#E15B5B] text-white',
      img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'f4',
      name: 'Minimalist Sofa',
      category: 'Living Room',
      price: '$499.00',
      badge: 'New',
      badgeColor: 'bg-[#0D3B36] text-white',
      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const bestSellers = [
    {
      id: 'b1',
      name: 'Accent Chair',
      price: '$179.00',
      img: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'b2',
      name: 'Coffee Table',
      price: '$129.00',
      img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'b3',
      name: 'Bookshelf',
      price: '$194.00',
      img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'b4',
      name: 'Bed Frame',
      price: '$390.00',
      img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop',
    },
  ];

  const testimonials = [
    {
      quote: 'The quality and design are absolutely amazing. It fits perfectly in my living room.',
      author: 'Sarah Johnson',
      role: 'Interior Designer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    },
    {
      quote: 'Fast delivery, great customer service, and the furniture looks even better in person.',
      author: 'Michael Brown',
      role: 'Homeowner',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    },
    {
      quote: 'I love how modern and durable the pieces are. Highly recommended!',
      author: 'Emily Davis',
      role: 'Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
    },
  ];

  const articles = [
    {
      title: 'How to Choose the Perfect Sofa for Your Home',
      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: 'Small Space Decor Ideas That Work',
      img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop',
    },
    {
      title: "2025 Furniture Trends You'll Love",
      img: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <div className="w-full bg-[#FFFFFF] text-[#1A1A1A] font-sans antialiased relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0D3B36] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in border border-white/20">
          <Check className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Embedded Live Banner (if in demo mode) */}
      {!isEmbedded && onBackToCaseStudy && (
        <div className="sticky top-0 z-50 bg-[#0D3B36] text-white px-4 py-2 flex items-center justify-between text-xs sm:text-sm border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold">Furnicom Live Demo Mode</span>
            <span className="hidden sm:inline text-white/70">
              — Experiencing the real interactive storefront
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://furnicom-beryl.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-white text-[#0D3B36] rounded-full font-bold hover:bg-neutral-100 transition-colors text-xs"
            >
              Open Live Site ↗
            </a>
            <button
              onClick={onBackToCaseStudy}
              className="px-3 py-1 bg-white/15 text-white border border-white/20 rounded-full font-medium hover:bg-white/25 transition-colors text-xs"
            >
              ← Return to Case Study
            </button>
          </div>
        </div>
      )}

      {/* =======================================================================
          1. HEADER & NAVBAR
         ======================================================================= */}
      <nav className="border-b border-neutral-100 bg-white sticky top-0 z-40">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="#home" className="text-2xl font-bold tracking-tight text-[#1A1A1A]">
              Furnicom
            </a>
          </div>

          {/* Navigation Links in Center Pill */}
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-[#757575]">
            {['Home', 'Shop', 'Collections', 'About Us', 'Blog', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActiveNav(item);
                  showToast(`Navigated to ${item}`);
                }}
                className={`px-4 py-2 rounded-full transition-all ${
                  activeNav === item
                    ? 'bg-[#0D3B36] text-white font-semibold shadow-sm'
                    : 'hover:text-[#1A1A1A]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Header Action Icons */}
          <div className="flex items-center gap-4 text-[#1A1A1A]">
            <button
              onClick={() => showToast('Search activated')}
              className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
              title="Search"
            >
              <Search className="w-5 h-5 text-[#1A1A1A]" />
            </button>
            <button
              onClick={() => showToast('Account modal')}
              className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
              title="Account"
            >
              <User className="w-5 h-5 text-[#1A1A1A]" />
            </button>
            <button
              onClick={() => showToast(`Cart contains ${cartCount} items`)}
              className="p-2 hover:bg-neutral-100 rounded-full transition-colors relative"
              title="Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#1A1A1A]" />
              <span className="absolute -top-0.5 -right-0.5 bg-[#0D3B36] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* =======================================================================
          2. HERO SECTION
         ======================================================================= */}
      <section id="home" className="relative overflow-hidden py-14 sm:py-20 bg-white">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Headline, subtext, CTAs, social proof */}
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#1A1A1A] leading-[1.15]">
                Modern Furniture<br />
                Made For Comfort<br />
                &amp; Style
              </h1>
              <p className="text-base sm:text-lg text-[#757575] max-w-[500px] leading-relaxed">
                Discover furniture that transforms your space with comfort, elegance, and lasting quality.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => showToast('Opening catalog...')}
                  className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D3B36] text-white font-semibold text-sm hover:bg-[#134e47] transition-all shadow-md hover:shadow-lg"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => showToast('Browsing Collections')}
                  className="px-7 py-3.5 rounded-full border border-neutral-300 text-[#1A1A1A] font-semibold text-sm hover:bg-neutral-50 transition-colors"
                >
                  Explore Collection
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-2">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
                  ].map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt="Customer"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <div className="text-xs sm:text-sm text-[#757575]">
                  <span className="font-semibold text-[#1A1A1A]">Trusted by 2,500+ customers</span>
                  <div className="flex items-center gap-1 text-[#E6A838] font-bold">
                    <span>4.8</span>
                    <Star className="w-3.5 h-3.5 fill-[#E6A838] text-[#E6A838]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual with teal armchair and monstera */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              {/* Soft mint backdrop circle */}
              <div className="absolute w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full bg-[#E5F1EE] -z-10" />

              {/* Premium Quality Badge */}
              <div className="absolute top-2 right-8 sm:right-16 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-neutral-100 flex items-center gap-1.5 text-xs font-semibold text-[#1A1A1A] z-20">
                <span className="text-amber-500">👑</span>
                <span>Premium Quality</span>
              </div>

              {/* Composition: Chair & Plant */}
              <div className="relative z-10 max-w-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=900&auto=format&fit=crop"
                  alt="Furnicom Modern Armchair"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain drop-shadow-2xl rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          3. TRUST / VALUE PERKS BANNER (Dark Teal #0D3B36)
         ======================================================================= */}
      <section className="bg-[#0D3B36] text-white py-6">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-white/10">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">Free Shipping</div>
                <div className="text-xs text-white/70">On all orders over $100</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-white/10">
                <RotateCcw className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">Easy Returns</div>
                <div className="text-xs text-white/70">30-day money back</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-white/10">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">Secure Payment</div>
                <div className="text-xs text-white/70">100% secure checkout</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-white/10">
                <Headphones className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">24/7 Support</div>
                <div className="text-xs text-white/70">Dedicated support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          4. SHOP BY CATEGORY
         ======================================================================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
              Shop By Category
            </h2>
            <button
              onClick={() => showToast('Viewing all categories')}
              className="text-xs sm:text-sm font-semibold text-[#757575] hover:text-[#0D3B36] transition-colors"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  showToast(`Selected category: ${cat.name}`);
                }}
                className={`group cursor-pointer rounded-2xl overflow-hidden border p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  selectedCategory === cat.name
                    ? 'border-[#0D3B36] bg-[#F4F9F7]'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                <div className="overflow-hidden rounded-xl h-36 sm:h-44 bg-neutral-100 mb-3">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-sm text-[#1A1A1A]">{cat.name}</h3>
                  <p className="text-xs text-[#757575] mt-0.5">{cat.items}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================================
          5. FEATURED PRODUCTS
         ======================================================================= */}
      <section className="py-16 sm:py-20 bg-[#FAFAFA]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
              Featured Products
            </h2>
            <button
              onClick={() => showToast('Viewing all featured products')}
              className="text-xs sm:text-sm font-semibold text-[#757575] hover:text-[#0D3B36] transition-colors"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="group relative rounded-2xl bg-white border border-neutral-200 overflow-hidden p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Badge if any */}
                {p.badge && (
                  <span
                    className={`absolute top-6 left-6 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${p.badgeColor}`}
                  >
                    {p.badge}
                  </span>
                )}

                <div className="overflow-hidden rounded-xl h-48 bg-neutral-50 mb-4 flex items-center justify-center">
                  <img
                    src={p.img}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-base text-[#1A1A1A]">{p.name}</h4>
                  <p className="text-xs text-[#757575] mt-0.5">{p.category}</p>

                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-100">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-[#1A1A1A]">{p.price}</span>
                      {p.oldPrice && (
                        <span className="text-xs line-through text-neutral-400">
                          {p.oldPrice}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handleAddToCart(p.name)}
                      className="p-2 rounded-full bg-neutral-100 hover:bg-[#0D3B36] hover:text-white text-[#1A1A1A] transition-colors"
                      title="Add to cart"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================================
          6. CUSTOMIZE YOUR DREAM FURNITURE BANNER
         ======================================================================= */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#08231F] text-white p-8 sm:p-14 min-h-[380px] flex items-center group">
            {/* Background image covering right side with smooth, subtle color fade on the left */}
            <div className="absolute inset-0 z-0">
              <img
                src={customSofaBanner}
                alt="Customize Your Dream Furniture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right sm:object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle color fade gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#072420] via-[#072420]/80 via-25% sm:via-30% to-transparent to-55% sm:to-60%" />
            </div>

            <div className="relative z-10 max-w-[480px] space-y-4">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Customize Your<br />Dream Furniture
              </h3>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                Create furniture that fits your space, style, and comfort perfectly.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setIsCustomizeModalOpen(true);
                    showToast('Opening 3D Customizer');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0D3B36] font-bold text-sm hover:bg-neutral-100 transition-all shadow-lg"
                >
                  <span>Customize Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          7. PROMOTIONAL BANNER (Elevate Your Space Today)
         ======================================================================= */}
      <section className="py-14 bg-[#FAFAFA]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-[#F5F1ED] border border-[#E8E2DC] p-8 sm:p-14 min-h-[380px] flex items-center group">
            {/* Background image covering right side with smooth, subtle color fade on the left */}
            <div className="absolute inset-0 z-0">
              <img
                src={elevateSpaceBanner}
                alt="Elevate Your Space Today"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right sm:object-center transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle color fade gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#F5F1ED] via-[#F5F1ED]/80 via-25% sm:via-30% to-transparent to-55% sm:to-60%" />
            </div>

            <div className="relative z-10 max-w-[480px] space-y-4">
              <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#0D3B36]">
                New Collection 2025
              </span>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A1A1A] leading-[1.15]">
                Elevate Your<br />Space Today
              </h3>
              <p className="text-[#757575] text-sm sm:text-base leading-relaxed">
                Stylish. Comfortable. Timeless.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => showToast('Opening New 2025 Collection')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0D3B36] text-white font-bold text-sm hover:bg-[#134e47] transition-all shadow-lg"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          8. WHY CHOOSE ANTI?
         ======================================================================= */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] mb-2">
            Why Choose Furnicom?
          </h2>
          <p className="text-sm sm:text-base text-[#757575] max-w-[600px] mx-auto mb-12">
            We combine quality craftsmanship with modern design to bring you the best furniture experience.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: 'High Quality',
                desc: 'Crafted with premium materials',
                icon: '💎',
              },
              {
                title: 'Modern Design',
                desc: 'Stylish furniture for every space',
                icon: '🛋️',
              },
              {
                title: 'Affordable Price',
                desc: 'Best quality at fair prices',
                icon: '🏷️',
              },
              {
                title: 'Sustainable',
                desc: 'Eco-friendly & responsible',
                icon: '🌿',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-neutral-200 bg-[#FAFAFA] flex flex-col items-center text-center transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="w-14 h-14 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-2xl shadow-sm mb-4">
                  {item.icon}
                </div>
                <h4 className="font-semibold text-base text-[#1A1A1A]">{item.title}</h4>
                <p className="text-xs text-[#757575] mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================================
          9. BEST SELLERS
         ======================================================================= */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
              Best Sellers
            </h2>
            <button
              onClick={() => showToast('Viewing all best sellers')}
              className="text-xs sm:text-sm font-semibold text-[#757575] hover:text-[#0D3B36] transition-colors"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl bg-white border border-neutral-200 p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-xl h-48 bg-neutral-50 mb-3 flex items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-semibold text-base text-[#1A1A1A]">{item.name}</h4>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-100">
                  <div className="flex items-center gap-1 text-[#E6A838] text-xs font-bold">
                    <span>★★★★★</span>
                    <span className="text-neutral-900 ml-1 font-mono">{item.price}</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(item.name)}
                    className="p-1.5 rounded-full bg-neutral-100 hover:bg-[#0D3B36] hover:text-white transition-colors"
                    title="Add to cart"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================================
          10. UP TO 30% OFF DISCOUNT BANNER
         ======================================================================= */}
      <section className="py-14 bg-white">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-[#E8F1EE] border border-[#0D3B36]/20 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1A1A]">
                Up To 30% Off<br />On Selected Items
              </h3>
              <p className="text-[#757575] text-sm">
                Transform your home with luxury furnishings at exclusive season prices.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => showToast('Filtered to 30% Off deals')}
                  className="px-6 py-3 rounded-full bg-[#0D3B36] text-white font-semibold text-sm hover:bg-[#134e47] transition-colors"
                >
                  Shop Now
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex items-center justify-center">
              {/* Badge 30% OFF */}
              <div className="absolute top-4 right-8 z-10 w-16 h-16 rounded-full bg-[#0D3B36] text-white font-bold text-xs flex flex-col items-center justify-center shadow-lg">
                <span>30%</span>
                <span className="text-[9px] uppercase tracking-wider">OFF</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=700&auto=format&fit=crop"
                alt="Discounted modern couch"
                referrerPolicy="no-referrer"
                className="rounded-2xl shadow-xl w-full h-56 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          11. STATISTICS / METRIC COUNTER BAR (Dark Teal #0D3B36)
         ======================================================================= */}
      <section className="bg-[#0D3B36] text-white py-12">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight">10K+</div>
              <div className="text-xs sm:text-sm text-white/70 mt-1">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight">500+</div>
              <div className="text-xs sm:text-sm text-white/70 mt-1">Unique Products</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight">15+</div>
              <div className="text-xs sm:text-sm text-white/70 mt-1">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight">98%</div>
              <div className="text-xs sm:text-sm text-white/70 mt-1">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================================
          12. WHAT OUR CUSTOMERS SAY (TESTIMONIALS)
         ======================================================================= */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] text-center mb-12">
            What Our Customers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-neutral-200 bg-[#FAFAFA] flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl text-emerald-600 font-serif leading-none">“</span>
                  <p className="text-sm text-[#1A1A1A] leading-relaxed mt-2">{t.quote}</p>
                </div>
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-neutral-200/60">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="font-semibold text-sm text-[#1A1A1A]">{t.author}</h5>
                    <div className="text-xs text-[#E6A838] flex items-center gap-0.5">
                      <span>★★★★★</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D3B36]" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          </div>
        </div>
      </section>

      {/* =======================================================================
          13. INSPIRATION & IDEAS (BLOG)
         ======================================================================= */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
              Inspiration &amp; Ideas
            </h2>
            <button
              onClick={() => showToast('Viewing all articles')}
              className="text-xs sm:text-sm font-semibold text-[#757575] hover:text-[#0D3B36] transition-colors"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((art, idx) => (
              <div
                key={idx}
                className="group rounded-2xl bg-white border border-neutral-200 overflow-hidden"
              >
                <div className="overflow-hidden h-48 bg-neutral-100">
                  <img
                    src={art.img}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-semibold text-base text-[#1A1A1A] leading-snug">
                    {art.title}
                  </h4>
                  <button
                    onClick={() => showToast(`Opening article: ${art.title}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D3B36] hover:underline mt-4"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================================
          14. SUBSCRIBE TO OUR NEWSLETTER
         ======================================================================= */}
      <section className="py-16 bg-white">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-[#EEF5F2] border border-[#0D3B36]/15 p-8 sm:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A] mb-2">
              Subscribe To Our Newsletter
            </h3>
            <p className="text-xs sm:text-sm text-[#757575] mb-6">
              Get the latest updates on new collections and exclusive offers.
            </p>

            {emailSubscribed ? (
              <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#0D3B36] bg-white py-3 px-6 rounded-full max-w-[400px] mx-auto shadow-sm">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Thank you! You are now subscribed.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (emailInput) {
                    setEmailSubscribed(true);
                    showToast('Subscribed to Furnicom newsletter!');
                  }
                }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-[500px] mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full sm:flex-1 px-5 py-3 rounded-full border border-neutral-300 text-sm focus:outline-none focus:border-[#0D3B36] bg-white"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0D3B36] text-white font-semibold text-sm hover:bg-[#134e47] transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =======================================================================
          15. COMPLETE FOOTER
         ======================================================================= */}
      <footer className="border-t border-neutral-200 bg-white py-14 text-sm text-[#757575]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {/* Col 1: Brand */}
            <div className="col-span-2 md:col-span-1 space-y-3">
              <span className="text-xl font-bold tracking-tight text-[#1A1A1A]">Furnicom</span>
              <p className="text-xs text-[#757575] leading-relaxed">
                Modern furniture for modern living. Quality, style, and comfort, all in one place.
              </p>
              <div className="flex items-center gap-3 pt-2 text-[#1A1A1A]">
                <span className="cursor-pointer hover:text-[#0D3B36]">fb</span>
                <span className="cursor-pointer hover:text-[#0D3B36]">tw</span>
                <span className="cursor-pointer hover:text-[#0D3B36]">ig</span>
                <span className="cursor-pointer hover:text-[#0D3B36]">pin</span>
              </div>
            </div>

            {/* Col 2: Shop */}
            <div>
              <h5 className="font-semibold text-sm text-[#1A1A1A] mb-3">Shop</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#home" className="hover:text-[#0D3B36]">All Products</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">New Arrivals</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Best Sellers</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Sale</a></li>
              </ul>
            </div>

            {/* Col 3: Information */}
            <div>
              <h5 className="font-semibold text-sm text-[#1A1A1A] mb-3">Information</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#home" className="hover:text-[#0D3B36]">About Us</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Delivery Information</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Returns &amp; Exchanges</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Col 4: Customer Care */}
            <div>
              <h5 className="font-semibold text-sm text-[#1A1A1A] mb-3">Customer Care</h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#home" className="hover:text-[#0D3B36]">Contact Us</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">FAQs</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Terms &amp; Conditions</a></li>
                <li><a href="#home" className="hover:text-[#0D3B36]">Warranty</a></li>
              </ul>
            </div>

            {/* Col 5: Contact Us */}
            <div>
              <h5 className="font-semibold text-sm text-[#1A1A1A] mb-3">Contact Us</h5>
              <ul className="space-y-2 text-xs">
                <li>123 Furniture St, Design City, DC 12345</li>
                <li>+1 234 567 8900</li>
                <li>support@furnicom.com</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
            <div>© 2026 Furnicom. All Rights Reserved.</div>
            <div className="flex items-center gap-4 text-neutral-500 font-mono text-[11px]">
              <span>VISA</span>
              <span>MASTERCARD</span>
              <span>APPLE PAY</span>
              <span>PAYPAL</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
