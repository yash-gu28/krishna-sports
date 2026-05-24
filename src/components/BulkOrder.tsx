import { useState } from 'react';
import { Building2, GraduationCap, Trophy, Users, Send, CheckCircle } from 'lucide-react';

const sports = [
  'Cricket', 'Badminton', 'Football', 'Volleyball', 'Basketball',
  'Tennis', 'Table Tennis', 'Kabaddi', 'Athletics', 'Multi-Sport Kit',
];

interface FormState {
  name: string;
  phone: string;
  sport: string;
  quantity: string;
  message: string;
}

const initialForm: FormState = { name: '', phone: '', sport: '', quantity: '', message: '' };

const clientTypes = [
  { icon: GraduationCap, label: 'Schools & Colleges' },
  { icon: Trophy, label: 'Sports Academies' },
  { icon: Building2, label: 'Corporate Clubs' },
  { icon: Users, label: 'Government Bodies' },
];

export default function BulkOrder() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'Enter a valid 10-digit mobile number';
    if (!form.sport) e.sport = 'Please select a sport';
    if (!form.quantity.trim()) e.quantity = 'Please enter estimated quantity';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const msg = `Hi Krishna Sports! I'd like a bulk order quote:%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Sport:* ${form.sport}%0A*Quantity:* ${form.quantity}%0A*Message:* ${form.message || 'N/A'}`;
    window.open(`https://wa.me/917412345678?text=${msg}`, '_blank');
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  const update = (key: keyof FormState, val: string) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  return (
    <section id="bulk" className="bg-gray-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — info */}
          <div>
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">B2B & Institutional</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              Bulk & Institutional Orders
            </h2>
            <p className="mt-4 text-gray-300 leading-relaxed">
              Supplying Jaipur's leading schools, academies, and corporate clubs with authentic sports equipment at
              competitive bulk pricing. Guaranteed original products with GST invoicing.
            </p>

            {/* Client types */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {clientTypes.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <div className="w-9 h-9 rounded-lg bg-amber-400/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-sm font-semibold text-white">{label}</span>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="mt-8 space-y-3">
              {[
                'Special bulk pricing for orders of 10+ units',
                'GST invoicing for schools & organizations',
                'Free delivery within Jaipur for orders ₹5,000+',
                'Dedicated relationship manager for repeat clients',
                'Custom branding / jersey printing available',
              ].map(b => (
                <div key={b} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  {b}
                </div>
              ))}
            </div>

            {/* Past clients */}
            <div className="mt-10 p-5 bg-gray-900 border border-gray-800 rounded-2xl">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Trusted By Institutions Across Jaipur</p>
              <div className="flex flex-wrap gap-2">
                {['SMS Sports Academy', 'Jaipuria School', 'Mahindra Cricket Club', 'REET Academy', 'Blue Star Sports Club', 'Mansarovar FC'].map(c => (
                  <span key={c} className="text-xs bg-gray-800 text-gray-400 px-3 py-1.5 rounded-full border border-gray-700">{c}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-black text-white mb-1">Request a Quotation</h3>
            <p className="text-sm text-gray-500 mb-6">Fill out the form and we'll respond on WhatsApp within 2 hours.</p>

            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-14 h-14 text-green-400 mx-auto mb-4" />
                <h4 className="text-lg font-black text-white">Request Sent!</h4>
                <p className="text-sm text-gray-400 mt-2">We'll reach out on WhatsApp shortly. Thank you!</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-amber-400 hover:underline font-semibold"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Full Name / Organization *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                    placeholder="e.g., Rajesh Kumar / SMS Academy"
                    className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 transition-colors ${
                      errors.name ? 'border-red-500 focus:ring-red-500/30' : 'border-gray-700 focus:border-amber-400/60 focus:ring-amber-400/20'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">WhatsApp / Mobile Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 transition-colors ${
                      errors.phone ? 'border-red-500 focus:ring-red-500/30' : 'border-gray-700 focus:border-amber-400/60 focus:ring-amber-400/20'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                </div>

                {/* Sport */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Sport Type *</label>
                  <select
                    value={form.sport}
                    onChange={e => update('sport', e.target.value)}
                    className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 transition-colors ${
                      errors.sport ? 'border-red-500 focus:ring-red-500/30' : 'border-gray-700 focus:border-amber-400/60 focus:ring-amber-400/20'
                    }`}
                  >
                    <option value="" className="bg-gray-900">Select a sport...</option>
                    {sports.map(s => <option key={s} value={s} className="bg-gray-900">{s}</option>)}
                  </select>
                  {errors.sport && <p className="text-xs text-red-400 mt-1">{errors.sport}</p>}
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Estimated Quantity *</label>
                  <input
                    type="text"
                    value={form.quantity}
                    onChange={e => update('quantity', e.target.value)}
                    placeholder="e.g., 20 bats, 30 jerseys, 5 football kits"
                    className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 transition-colors ${
                      errors.quantity ? 'border-red-500 focus:ring-red-500/30' : 'border-gray-700 focus:border-amber-400/60 focus:ring-amber-400/20'
                    }`}
                  />
                  {errors.quantity && <p className="text-xs text-red-400 mt-1">{errors.quantity}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Additional Requirements</label>
                  <textarea
                    value={form.message}
                    onChange={e => update('message', e.target.value)}
                    placeholder="Brand preferences, custom printing, delivery date, etc."
                    rows={3}
                    className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/20 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-gray-950 font-bold py-3.5 rounded-xl text-sm transition-colors shadow-lg shadow-amber-400/20"
                >
                  <Send className="w-4 h-4" />
                  Send Quotation Request
                </button>
                <p className="text-xs text-gray-600 text-center">Submitting opens WhatsApp with your filled details</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
