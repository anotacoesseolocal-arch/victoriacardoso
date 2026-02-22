import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import About from './pages/About';
import ServicesList from './pages/ServicesList';
import ServiceDetail from './pages/ServiceDetail';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import { BRAND } from './constants';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-lg py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-tighter text-white uppercase">
          VICTÓRIA <span className="text-[#9012A1]">CARDOSO</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-sm font-bold uppercase tracking-widest hover:text-[#9012A1] transition-colors ${location.pathname === link.path ? 'text-[#9012A1]' : 'text-[#9012A1]'}`}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href={`https://wa.me/${BRAND.whatsapp}`} 
            className="bg-[#9012A1] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#7a0f88] transition-all"
          >
            AGENDAR AGORA
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 p-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className="text-xl font-bold uppercase tracking-widest text-[#9012A1]"
              >
                {link.name}
              </Link>
            ))}
            <a 
              href={`https://wa.me/${BRAND.whatsapp}`} 
              className="bg-[#9012A1] text-white px-6 py-4 rounded-full font-bold text-center"
            >
              AGENDAR AGORA
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/servicos" element={<ServicesList />} />
        <Route path="/servicos/:slug" element={<ServiceDetail />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/politica-de-privacidade" element={<Privacy />} />
      </Routes>
    </div>
  );
}
