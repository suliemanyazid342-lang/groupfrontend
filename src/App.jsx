import { useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Listings from './components/Listings';
import Features from './components/Features';
import Agents from './components/Agents';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PropertyModal from './components/PropertyModal';
import AuthModal from './components/AuthModal';
import Toast from './components/Toast';
import { ArrowUp } from 'lucide-react';

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-6 z-50 w-12 h-12 gradient-bg text-white rounded-2xl flex items-center justify-center shadow-xl hover:scale-110 transition-all animate-scale-in"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen dark:bg-gray-900 transition-colors">
        <Navbar />
        <Hero />
        <Categories />
        <Listings />
        <Features />
        <Agents />
        <Testimonials />
        <Contact />
        <Footer />
        <PropertyModal />
        <AuthModal />
        <Toast />
        <ScrollToTop />
      </div>
    </AppProvider>
  );
}
