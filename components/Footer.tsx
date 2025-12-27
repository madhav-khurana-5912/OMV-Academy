
import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-100 py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white">
              <span className="font-bold text-sm">O</span>
            </div>
            <span className="text-slate-900 font-bold text-lg tracking-tight">OMV Academy</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-medium text-slate-500">
            <a href="#about" className="hover:text-blue-600 transition-colors">About Us</a>
            <a href="#courses" className="hover:text-blue-600 transition-colors">Courses</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          </div>

          <div className="flex items-center gap-6">
            <p className="text-sm text-slate-400 font-medium">
              © {new Date().getFullYear()} OMV Academy.
            </p>
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
              aria-label="Back to top"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
