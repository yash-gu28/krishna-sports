import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryExplorer from './components/CategoryExplorer';
import Services from './components/Services';
import BulkOrder from './components/BulkOrder';
import TrustReviews from './components/TrustReviews';
import Footer from './components/Footer';

function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const waNumber = '917412345678';
  const defaultMsg = 'Hi Krishna Sports! I have an enquiry.';

  const handleOpen = () => setOpen(!open);
  const handleClick = () => {
    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(defaultMsg)}`,
      '_blank'
    );
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-green-500 hover:bg-green-400 text-white shadow-xl shadow-green-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-2xl shadow-2xl overflow-hidden w-72 sm:w-80">
          <div className="bg-green-500 px-4 py-4 flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-sm">Krishna Sports</p>
              <p className="text-green-100 text-xs">Typically replies in &lt; 10 min</p>
            </div>
            <button
              onClick={handleOpen}
              className="text-white hover:bg-green-600 p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-700 mb-4">
              Hi there! How can we help you today? Ask about products, services, or bulk orders.
            </p>
            <button
              onClick={handleClick}
              className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
            >
              Start Chat
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />
      <Hero />
      <CategoryExplorer />
      <Services />
      <BulkOrder />
      <TrustReviews />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
