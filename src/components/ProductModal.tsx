import { X, CheckCircle, XCircle, MessageCircle, Tag, ChevronRight } from 'lucide-react';
import type { Product } from '../data/products';

interface Props {
  product: Product;
  onClose: () => void;
}

const categoryLabels: Record<string, string> = {
  cricket: 'Cricket',
  racket: 'Racket Sports',
  football: 'Football & Team',
  fitness: 'Fitness & Gym',
  sportswear: 'Sportswear',
};

export default function ProductModal({ product, onClose }: Props) {
  const waMessage = encodeURIComponent(
    `Hi Krishna Sports! I'm interested in the *${product.name}* (${product.brand}) priced at ${product.priceLabel}. Is it available in stock?`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative bg-gray-900 border border-gray-700 rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Product image */}
        <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-2xl sm:rounded-t-2xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-amber-400 text-gray-950 text-xs font-bold px-2.5 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-gray-950/70 hover:bg-gray-950 text-white rounded-full p-1.5 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {/* Brand & category */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">{product.brand}</span>
            <ChevronRight className="w-3 h-3 text-gray-600" />
            <span className="text-xs text-gray-500">{categoryLabels[product.category]}</span>
          </div>

          {/* Name */}
          <h2 className="text-xl font-black text-white leading-tight">{product.name}</h2>

          {/* Price & stock */}
          <div className="flex items-center gap-4 mt-3">
            <span className="text-2xl font-black text-amber-400">{product.priceLabel}</span>
            <span className={`flex items-center gap-1.5 text-sm font-semibold ${product.inStock ? 'text-green-400' : 'text-red-400'}`}>
              {product.inStock
                ? <><CheckCircle className="w-4 h-4" /> In Stock</>
                : <><XCircle className="w-4 h-4" /> Out of Stock</>
              }
            </span>
          </div>

          {/* Description */}
          <p className="mt-4 text-sm text-gray-300 leading-relaxed">{product.description}</p>

          {/* Specs */}
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Specifications</span>
            </div>
            <ul className="space-y-2">
              {product.specs.map((spec, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <a
            href={`https://wa.me/917412345678?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-400 text-white font-bold py-3.5 rounded-xl text-sm transition-colors shadow-lg shadow-green-500/20"
          >
            <MessageCircle className="w-5 h-5" />
            Inquire Stock via WhatsApp
          </a>
          <p className="text-center text-xs text-gray-600 mt-2">Typically replies in &lt; 10 minutes</p>
        </div>
      </div>
    </div>
  );
}
