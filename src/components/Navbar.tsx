import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';

const links = [
  { label: 'Catalog', href: '#catalog' },
  { label: 'Services', href: '#services' },
  { label: 'Bulk Orders', href: '#bulk' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#footer' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-gray-950/95 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-400/30">
              <ShoppingBag className="w-5 h-5 text-gray-950" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-white font-bold text-lg leading-tight tracking-tight">Krishna</span>
              <span className="block text-amber-400 text-xs font-semibold tracking-widest uppercase leading-none">Sports</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-amber-400 text-sm font-medium transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+917412345678"
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              +91 74123 45678
            </a>
            <a
              href="https://wa.me/917412345678?text=Hi%20Krishna%20Sports!%20I%20have%20an%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-400 hover:bg-amber-300 text-gray-950 text-sm font-bold px-4 py-2 rounded-lg transition-colors duration-200 shadow-lg shadow-amber-400/20"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-gray-950 border-t border-gray-800">
          <nav className="px-4 py-4 space-y-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-gray-300 hover:text-amber-400 py-2.5 px-3 rounded-lg hover:bg-white/5 text-sm font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://wa.me/917412345678?text=Hi%20Krishna%20Sports!%20I%20have%20an%20enquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-center bg-amber-400 text-gray-950 text-sm font-bold px-4 py-3 rounded-lg"
            >
              WhatsApp Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
