
import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=800&auto=format&fit=crop" 
              alt="Teacher and Student" 
              className="rounded-3xl shadow-2xl relative z-10"
            />
            {/* Functional Floating WhatsApp indicator */}
            <a 
              href={BUSINESS_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -top-4 -right-4 bg-white p-2 rounded-full shadow-lg z-20 hover:scale-110 transition-transform active:scale-95"
            >
               <div className="bg-[#25D366] text-white p-2 rounded-full">
                 <MessageCircle size={28} />
               </div>
            </a>
          </div>

          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              More Than Just a Coaching Institute
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              At OMV Academy, we believe every student has unique potential waiting to be unlocked. Founded with a vision to provide quality education that is accessible and effective, we focus on conceptual clarity rather than rote learning.
            </p>
            
            <ul className="space-y-5">
              {[
                'Dedicated mentorship programs for individual student growth.',
                'Comprehensive study materials updated with the latest exam patterns.',
                'Regular parent-teacher meetings to track progress transparently.'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-blue-600" />
                  </div>
                  <span className="text-slate-700 font-medium leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a 
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
              >
                Join OMV Academy Today
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
