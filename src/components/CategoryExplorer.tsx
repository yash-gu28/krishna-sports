import { useState, useMemo } from 'react';
import { Search, Trophy, Target, Zap, Circle, Dumbbell, Shirt, ChevronRight } from 'lucide-react';
import { products, categories } from '../data/products';
import type { Category } from '../data/products';
import ProductModal from './ProductModal';
import type { Product } from '../data/products';

const iconMap: Record<string, React.ElementType> = {
  trophy: Trophy,
  'circle-dot': Target,
  zap: Zap,
  circle: Circle,
  dumbbell: Dumbbell,
  shirt: Shirt,
};

function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group text-left bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-amber-400/40 transition-all duration-300 hover:shadow-lg hover:shadow-amber-400/8 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
    >
      <div className="relative h-44 overflow-hidden bg-gray-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-amber-400 text-gray-950 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        <span className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
          product.inStock
            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
            : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
      <div className="p-4">
        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">{product.brand}</span>
        <h3 className="text-sm font-bold text-white mt-1 leading-snug line-clamp-2 group-hover:text-amber-400 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-black text-white">{product.priceLabel}</span>
          <span className="flex items-center gap-1 text-xs text-gray-500 group-hover:text-amber-400 transition-colors font-medium">
            Details <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </button>
  );
}

export default function CategoryExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === (activeCategory as Category));
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.specs.some(s => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeCategory, query]);

  return (
    <section id="catalog" className="bg-gray-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Digital Catalog</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">Explore Our Sports Inventory</h2>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm">
            Browse authentic gear from top brands. Click any product to view details and check availability instantly via WhatsApp.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search if your gear is in stock..."
            className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/30 transition-colors"
          />
        </div>

        {/* Category tabs */}
        <div className="flex overflow-x-auto gap-2 pb-2 mb-8 scrollbar-hide">
          {categories.map(cat => {
            const Icon = iconMap[cat.icon];
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-400 text-gray-950 border-amber-400 shadow-lg shadow-amber-400/20'
                    : 'bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-500">
            Showing <span className="text-white font-semibold">{filtered.length}</span> products
            {query && <> for "<span className="text-amber-400">{query}</span>"</>}
          </p>
          {filtered.length > 0 && !query && (
            <p className="text-xs text-gray-600">Click any item to view specs & pricing</p>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onClick={() => setSelected(p)} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-400 font-semibold">No products found</p>
            <p className="text-sm text-gray-600 mt-1">Try a different search or ask us on WhatsApp</p>
            <a
              href={`https://wa.me/917412345678?text=Hi!%20I'm%20looking%20for%20${encodeURIComponent(query)}%20–%20is%20it%20available?`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        )}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
