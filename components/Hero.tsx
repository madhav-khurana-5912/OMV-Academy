
import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-24 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Left */}
          <div className="text-left animate-in fade-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-blue-700 tracking-wide uppercase">5-Star Rated Institute</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Unlock Your <br /> Potential at <span className="text-blue-600">OMV Academy</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Expert coaching for competitive exams and board preparations with a proven track record of excellence. Join the community of achievers.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a 
                href={BUSINESS_INFO.phoneLink}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 text-white rounded-lg font-bold text-base hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                <Phone size={20} />
                Call Now
              </a>
              <a 
                href={BUSINESS_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366] text-white rounded-lg font-bold text-base hover:bg-[#20bd5c] transition-all shadow-lg"
              >
                <MessageCircle size={20} />
                WhatsApp Enquiry
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?u=hero${i}`} 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    alt="Student"
                  />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-50 flex items-center justify-center text-blue-600 text-xs font-bold">
                  +500
                </div>
              </div>
              <p className="text-sm font-medium text-slate-500">Students trusted us</p>
            </div>
          </div>

          {/* Image Right */}
          <div className="relative animate-in fade-in slide-in-from-right duration-700">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop" 
                alt="Students studying" 
                className="w-full h-full object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <p className="text-white text-xl font-bold">Your future starts here.</p>
              </div>
            </div>
            {/* Abstract element */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
