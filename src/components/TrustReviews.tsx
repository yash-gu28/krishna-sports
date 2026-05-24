import { Star, Shield, Package, Award, ThumbsUp, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Rahul Sharma',
    location: 'Mansarovar, Jaipur',
    rating: 5,
    text: "Best place near Mansarovar for professional English Willow bat selection. The bat knocking service is absolutely top-notch — my SG Sunny Tonny was ready to play in 24 hours. The owner personally advises on bat weight and profile. Won't go anywhere else!",
    sport: 'Cricket',
    date: '2 weeks ago',
  },
  {
    name: 'Priya Verma',
    location: 'Gopalpura, Jaipur',
    rating: 5,
    text: "Got my Yonex Astrox 77 strung here with BG80 at 28 lbs — the electronic machine makes all the difference. Tension was spot on and felt amazing during my district tournament. Service was done same day! Highly recommend to all serious badminton players.",
    sport: 'Badminton',
    date: '1 month ago',
  },
  {
    name: 'Coach Anil Gupta',
    location: 'Vaishali Nagar, Jaipur',
    rating: 5,
    text: "Ordered 40 team jerseys for our football academy from Krishna Sports. Full sublimation printing was flawless — colors are vibrant and quality is great after multiple washes. Delivered on time before our inter-school tournament. GST invoice provided promptly. Superb service!",
    sport: 'Football',
    date: '3 weeks ago',
  },
  {
    name: 'Deepak Meena',
    location: 'Sanganer, Jaipur',
    rating: 5,
    text: "Running a cricket coaching academy and Krishna Sports has been our go-to supplier for 5 years. SG Test balls, SS helmets, batting pads — all authentic, never a fake product. Bulk pricing is genuinely competitive and they deliver right here in Jaipur.",
    sport: 'Cricket',
    date: '1 month ago',
  },
  {
    name: 'Surbhi Agarwal',
    location: 'Jagatpura, Jaipur',
    rating: 5,
    text: "Bought a Nivia gym dumbbell set and yoga mats for our apartment gym. Great prices, everything in stock unlike big online stores. The staff is very helpful and knowledgeable. Location near Ridhi Sidhi is easy to find. Will definitely recommend!",
    sport: 'Fitness',
    date: '2 months ago',
  },
  {
    name: 'Mohit Singhvi',
    location: 'Lalkothi, Jaipur',
    rating: 5,
    text: "20+ years of trust — that tagline is absolutely real. My father bought his first cricket bat here, and now I shop here too. The range is incredible for Jaipur, and the prices match or beat online. Always ready stock and friendly service. Krishna Sports is an institution!",
    sport: 'Cricket',
    date: '3 months ago',
  },
];

const badges = [
  { icon: Award, label: '20+ Years of Trust', sub: 'Serving Jaipur Since 2004' },
  { icon: Shield, label: '100% Authentic Brands', sub: 'Certified Dealer' },
  { icon: Package, label: 'Ready Stock Always', sub: '500+ Products Available' },
  { icon: ThumbsUp, label: '1000+ Happy Customers', sub: 'Academies & Individuals' },
];

function StarRow({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < n ? 'text-amber-400 fill-amber-400' : 'text-gray-700'}`} />
      ))}
    </div>
  );
}

export default function TrustReviews() {
  return (
    <section id="reviews" className="bg-gray-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Trust badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {badges.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-4 bg-gray-950/60 border border-gray-800 rounded-2xl p-5 hover:border-amber-400/30 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-amber-400/15 flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <p className="text-sm font-black text-white leading-tight">{label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Reviews header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Customer Reviews</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">What Jaipur Players Say</h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <StarRow n={5} />
            <span className="text-white font-bold text-sm">4.9</span>
            <span className="text-gray-500 text-sm">(200+ reviews)</span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(r => (
            <div key={r.name} className="bg-gray-950/70 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-colors relative">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-gray-800" />
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400/30 to-amber-600/30 flex items-center justify-center flex-shrink-0 border border-amber-400/20">
                  <span className="text-amber-400 font-black text-sm">{r.name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{r.name}</p>
                  <p className="text-xs text-gray-500">{r.location}</p>
                </div>
              </div>
              <StarRow n={r.rating} />
              <p className="mt-3 text-sm text-gray-300 leading-relaxed">{r.text}</p>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-800">
                <span className="text-xs bg-gray-800 text-gray-400 px-2.5 py-1 rounded-full">{r.sport}</span>
                <span className="text-xs text-gray-600">{r.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Google CTA */}
        <div className="text-center mt-10">
          <a
            href="https://maps.google.com/?q=Krishna+Sports+Gopalpura+Bypass+Jaipur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-amber-400 transition-colors font-semibold"
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            View all reviews on Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}
