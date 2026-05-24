import { Clock, CheckCircle, MessageCircle } from 'lucide-react';

const services = [
  {
    icon: '🏏',
    title: 'Cricket Bat Knocking & Oiling',
    tagline: 'Extend bat life. Maximize performance.',
    description:
      'Our expert technicians knock your bat using a professional knocking mallet — soft, medium, and hard stages — to compress the willow fibers and create a hardened surface. English & Kashmir Willow handled with care.',
    features: [
      'Linseed oil treatment before knocking',
      '3-stage knocking process (1–2 hrs)',
      'Edge and toe protection tape fitting',
      'Post-service performance check',
    ],
    price: '₹150 – ₹350',
    turnaround: '24–48 Hours',
    highlight: 'Most Popular Service',
    color: 'amber',
    waMsg: 'Hi Krishna Sports! I need Cricket Bat Knocking & Oiling service. Please let me know the slot.',
  },
  {
    icon: '🏸',
    title: 'Precision Racket Stringing',
    tagline: 'Electronic machine. Tournament tension.',
    description:
      'We use an electronic constant-pull stringing machine for precise tension control — from 18 to 30 lbs. Badminton, tennis, squash rackets. Your choice of BG65, BG80, Aerosonic, Duraflex, and more.',
    features: [
      'Electronic constant-pull machine',
      'All major string brands stocked',
      'Tension range: 18–30 lbs',
      'Grommet check & grip replacement',
    ],
    price: '₹200 – ₹600',
    turnaround: 'Same Day',
    highlight: 'Electronic Precision',
    color: 'sky',
    waMsg: 'Hi Krishna Sports! I need my racket strung. Please advise on string options and slot.',
  },
  {
    icon: '👕',
    title: 'Custom Sublimation Jersey Printing',
    tagline: 'Your design. Tournament-ready kits.',
    description:
      'Full-sublimation printing on high-grade dry-fit fabric. Custom team jerseys for cricket, football, badminton, and kabaddi. Ideal for Jaipur schools, academies, and corporate sports events.',
    features: [
      'Full-color sublimation on dry-fit fabric',
      'Custom logos, names & numbers',
      'Minimum order: 10 pieces',
      'Bulk discounts for 50+ pieces',
    ],
    price: '₹350 – ₹750 / piece',
    turnaround: '5–7 Working Days',
    highlight: 'Bulk Discounts Available',
    color: 'orange',
    waMsg: 'Hi Krishna Sports! I need custom sublimation jerseys for my team/academy. Can you share pricing?',
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; badge: string; btn: string }> = {
  amber: {
    bg: 'bg-amber-400/8',
    border: 'border-amber-400/20',
    text: 'text-amber-400',
    badge: 'bg-amber-400/15 text-amber-300 border-amber-400/25',
    btn: 'bg-amber-400 hover:bg-amber-300 text-gray-950',
  },
  sky: {
    bg: 'bg-sky-400/8',
    border: 'border-sky-400/20',
    text: 'text-sky-400',
    badge: 'bg-sky-400/15 text-sky-300 border-sky-400/25',
    btn: 'bg-sky-500 hover:bg-sky-400 text-white',
  },
  orange: {
    bg: 'bg-orange-400/8',
    border: 'border-orange-400/20',
    text: 'text-orange-400',
    badge: 'bg-orange-400/15 text-orange-300 border-orange-400/25',
    btn: 'bg-orange-500 hover:bg-orange-400 text-white',
  },
};

export default function Services() {
  return (
    <section id="services" className="bg-gray-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Specialized Services</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">Expert Sports Services</h2>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm">
            Professional services trusted by top Jaipur coaches and athletes. Quality equipment maintenance that makes a real difference on the field.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map(svc => {
            const c = colorMap[svc.color];
            return (
              <div
                key={svc.title}
                className={`relative rounded-2xl border ${c.border} ${c.bg} p-6 flex flex-col group hover:scale-[1.01] transition-transform duration-300`}
              >
                {/* Badge */}
                <span className={`self-start text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${c.badge} mb-4`}>
                  {svc.highlight}
                </span>

                {/* Icon & title */}
                <div className="text-4xl mb-3">{svc.icon}</div>
                <h3 className="text-lg font-black text-white">{svc.title}</h3>
                <p className={`text-xs font-semibold ${c.text} mt-1 mb-3`}>{svc.tagline}</p>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{svc.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-5 flex-1">
                  {svc.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${c.text}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Price & turnaround */}
                <div className="flex items-center justify-between py-3 border-t border-white/8 mb-4">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Pricing</p>
                    <p className={`text-base font-black ${c.text}`}>{svc.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Turnaround</p>
                    <div className="flex items-center gap-1 justify-end">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      <p className="text-sm font-bold text-white">{svc.turnaround}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/917412345678?text=${encodeURIComponent(svc.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full ${c.btn} font-bold py-3 rounded-xl text-sm transition-colors`}
                >
                  <MessageCircle className="w-4 h-4" />
                  Book via WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
