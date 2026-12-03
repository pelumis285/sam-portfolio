import { Code2, Heart, ArrowUp } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { settings } = usePortfolio();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 border-t border-dark-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-white">Samuel<span className="text-primary-400">.dev</span></span>
          </div>

          {/* Center */}
          <div className="text-center">
            <p className="text-dark-400 text-sm flex items-center justify-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Samuel Animashaun
            </p>
            <p className="text-dark-500 text-xs mt-1">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Quick Links & Back to top */}
          <div className="flex items-center justify-end gap-4">
            <a href={`mailto:${settings.email}`} className="text-dark-400 hover:text-primary-400 text-sm transition-colors">
              {settings.email}
            </a>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-lg bg-dark-800 hover:bg-primary-600 text-dark-400 hover:text-white flex items-center justify-center transition-all"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
