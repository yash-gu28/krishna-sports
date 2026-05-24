import { MapPin, Phone, Clock, CreditCard, ShoppingBag, Instagram, Facebook, Youtube } from 'lucide-react';

const navLinks = [
  { label: 'Cricket Catalog', href: '#catalog' },
  { label: 'Badminton & Racket', href: '#catalog' },
  { label: 'Football & Team', href: '#catalog' },
  { label: 'Fitness & Gym', href: '#catalog' },
  { label: 'Sportswear', href: '#catalog' },
];

const serviceLinks = [
  { label: 'Bat Knocking & Oiling', href: '#services' },
  { label: 'Racket Stringing', href: '#services' },
  { label: 'Jersey Printing', href: '#services' },
  { label: 'Bulk / Institutional Orders', href: '#bulk' },
  { label: 'Get Quotation', href: '#bulk' },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-gray-950 border-t border-gray-800">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-amber-400 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-gray-950" strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-white font-bold text-lg leading-tight">Krishna</span>
                <span className="block text-amber-400 text-xs font-semibold tracking-widest uppercase">Sports</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Jaipur's most trusted sports goods dealer since 2004. Authentic gear, expert services, and genuine care for every athlete.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: 'Instagram', href: '#' },
                { Icon: Facebook, label: 'Facebook', href: '#' },
                { Icon: Youtube, label: 'YouTube', href: '#' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-amber-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Products</h4>
            <ul className="space-y-2.5">
              {navLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-gray-400 hover:text-amber-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Visit Us</h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-white font-semibold">Krishna Sports</p>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                    Plot No 3, Surya Nagar,<br />
                    Gopalpura Bypass, near Ridhi Sidhi,<br />
                    Jaipur, Rajasthan – 302018
                  </p>
                  <a
                    href="https://maps.google.com/?q=Gopalpura+Bypass+near+Ridhi+Sidhi+Circle+Jaipur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-block text-xs text-amber-400 hover:underline font-semibold"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+917412345678" className="text-sm text-white hover:text-amber-400 transition-colors font-semibold">+91 74123 45678</a>
                  <p className="text-xs text-gray-500 mt-0.5">Call or WhatsApp</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-gray-300">Mon – Sat: 10:30 AM – 8:00 PM</p>
                  <p className="text-xs text-red-400 mt-0.5 font-semibold">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Payment methods */}
            <div className="mt-5 pt-5 border-t border-gray-800">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-3.5 h-3.5 text-gray-500" />
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Payments Accepted</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Cash', 'UPI', 'GPay', 'PhonePe', 'Paytm', 'Cards'].map(p => (
                  <span key={p} className="text-xs bg-gray-800 text-gray-300 px-2.5 py-1 rounded-lg border border-gray-700">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 px-4 sm:px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Krishna Sports, Jaipur. All rights reserved.
          </p>
          <p className="text-xs text-gray-700">
            Authentic products · GST invoicing available · Trusted since 2004
          </p>
        </div>
      </div>
    </footer>
  );
}
