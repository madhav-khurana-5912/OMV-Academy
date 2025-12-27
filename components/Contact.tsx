
import React, { useState } from 'react';
import { MapPin, Phone, Clock, Loader2, Navigation, Share2, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Optional: Scroll to top of form
      const form = document.getElementById('enquiry-form');
      form?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'OMV Academy',
          text: 'Check out OMV Academy for best coaching in Tagore Garden!',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      alert('Copy this link: ' + window.location.href);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Form Side */}
          <div id="enquiry-form" className="bg-white p-8 md:p-12 rounded-[2rem] shadow-2xl border border-slate-50">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Get in Touch</h2>
            <p className="text-slate-500 mb-10">Fill out the form below and our team will contact you shortly.</p>
            
            {submitted ? (
              <div className="py-12 text-center animate-in zoom-in duration-500">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Inquiry Submitted!</h3>
                <p className="text-slate-600 mb-8">We've received your request. Mohit Sir will get back to you within 24 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black tracking-widest text-slate-700 uppercase mb-2">Full Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-black tracking-widest text-slate-700 uppercase mb-2">Phone Number</label>
                    <input required type="tel" placeholder="+91 98765 43210" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all outline-none" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-black tracking-widest text-slate-700 uppercase mb-2">Interested Course</label>
                  <select required className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all outline-none appearance-none cursor-pointer">
                    <option value="">Select a course</option>
                    <option value="tuition">Class 10-12 Tuition</option>
                    <option value="entrance">Entrance Exam Prep</option>
                    <option value="foundation">Foundation Courses</option>
                    <option value="other">Other Query</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black tracking-widest text-slate-700 uppercase mb-2">Message</label>
                  <textarea rows={4} placeholder="How can we help you?" className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all outline-none resize-none"></textarea>
                </div>

                <button 
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <><Send size={20} /> Submit Enquiry</>}
                </button>
              </form>
            )}
          </div>

          {/* Visit Us Side */}
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Visit Us</h2>
            <p className="text-slate-500 mb-10">Experience our top-rated facilities and meet Mohit Sir in person.</p>
            
            <div className="space-y-10 mb-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900 mb-1 uppercase text-xs tracking-widest">Address</h4>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">{BUSINESS_INFO.address}</p>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href={BUSINESS_INFO.googleMapsLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors"
                    >
                      <Navigation size={14} /> Directions
                    </a>
                    <button 
                      onClick={handleShare}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors"
                    >
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1 uppercase text-xs tracking-widest">Phone</h4>
                  <p className="text-slate-500 text-sm leading-relaxed mb-2">{BUSINESS_INFO.displayPhone}</p>
                  <a 
                    href={BUSINESS_INFO.phoneLink}
                    className="text-blue-600 font-bold text-xs hover:underline"
                  >
                    Call Now
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1 uppercase text-xs tracking-widest">Office Hours</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{BUSINESS_INFO.timings}</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-lg h-[300px] group">
              <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
                 <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-transform duration-700" alt="Map View New Delhi" />
                 <div className="absolute inset-0 flex items-center justify-center bg-black/5">
                    <a href={BUSINESS_INFO.googleMapsLink} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold shadow-xl border border-slate-100 hover:bg-slate-50 transition-colors flex items-center gap-2">
                      <MapPin className="text-blue-600" /> View on Google Maps
                    </a>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
