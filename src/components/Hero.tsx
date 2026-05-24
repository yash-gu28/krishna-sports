import { MapPin, Clock, ChevronDown, Star, Shield, Package } from 'lucide-react';

function StoreStatusBadge() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon..6=Sat
  const hour = now.getHours();
  const minute = now.getMinutes();
  const timeVal = hour * 60 + minute;
  const opensAt = 10 * 60 + 30;
  const closesAt = 20 * 60;
  const isOpen = day !== 0 && timeVal >= opensAt && timeVal < closesAt;

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${
      isOpen
        ? 'bg-green-500/15 border-green-500/30 text-green-400'
        : 'bg-red-500/15 border-red-500/30 text-red-400'
    }`}>
      <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
      {isOpen ? 'Open Now • Closes 8:00 PM' : day === 0 ? 'Closed Today (Sunday)' : 'Closed • Opens 10:30 AM'}
    </div>
  );
}

const sports = ['Cricket', 'Badminton', 'Football', 'Tennis', 'Fitness'];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gray-950">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Sports background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/60 via-gray-950/50 to-gray-950" />
        {/* Accent glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-400/8 rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-3xl">
          {/* Status + Sport tags */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <StoreStatusBadge />
            <div className="hidden sm:flex gap-2">
              {sports.map(s => (
                <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-white/8 text-gray-400 border border-white/10">{s}</span>
              ))}
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            Jaipur's Premier{' '}
            <span className="text-amber-400 relative">
              Sports Destination
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 6C50 2 100 1 150 3C200 5 250 6 298 4" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-5 text-lg text-gray-300 leading-relaxed max-w-2xl">
            Authentic gear from <strong className="text-white">SG, MRF, Yonex, Nivia, SS</strong> — trusted by Jaipur's schools, academies, and champions for over <strong className="text-white">20 years</strong>. Walk in or order via WhatsApp.
          </p>

          {/* Location badge */}
          <a
            href="https://maps.google.com/?q=Gopalpura+Bypass+near+Ridhi+Sidhi+Circle+Jaipur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 mt-6 px-4 py-3 bg-white/8 hover:bg-white/12 border border-white/15 rounded-xl text-sm text-gray-200 transition-all duration-200 group"
          >
            <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Plot No 3, Surya Nagar, Gopalpura Bypass, near Ridhi Sidhi, Jaipur</span>
            <span className="ml-1 text-amber-400 text-xs font-semibold group-hover:underline">Get Directions →</span>
          </a>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-gray-950 font-bold px-7 py-3.5 rounded-xl text-sm transition-all duration-200 shadow-xl shadow-amber-400/25 hover:shadow-amber-400/40 hover:-translate-y-0.5"
            >
              Explore Catalog
            </a>
            <a
              href="https://wa.me/917412345678?text=Hi!%20I'd%20like%20to%20check%20stock%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl text-sm border border-white/15 transition-all duration-200 hover:-translate-y-0.5"
            >
              Check Stock via WhatsApp
            </a>
          </div>

          {/* Trust pills */}
          <div className="mt-10 flex flex-wrap gap-4">
            {[
              { icon: Star, text: '20+ Years of Trust' },
              { icon: Shield, text: '100% Authentic Brands' },
              { icon: Package, text: 'Ready Stock Always' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-gray-400">
                <Icon className="w-4 h-4 text-amber-400" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/10">
          {[
            { value: '500+', label: 'Products In Stock' },
            { value: '50+', label: 'Premium Brands' },
            { value: '200+', label: 'Academies Served' },
            { value: '20+', label: 'Years Experience' },
          ].map(stat => (
            <div key={stat.label} className="bg-gray-900/80 p-6 text-center hover:bg-gray-900 transition-colors">
              <div className="text-2xl font-black text-amber-400">{stat.value}</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a href="#catalog" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-amber-400 transition-colors animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
