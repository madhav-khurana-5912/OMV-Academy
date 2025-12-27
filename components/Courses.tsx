
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COURSES } from '../constants';

const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Our Courses</h2>
            <p className="text-slate-600 text-lg">Tailored programs to meet diverse educational needs.</p>
          </div>
          <a href="#contact" className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:underline">
            View All Courses <ArrowRight size={20} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {COURSES.map((course) => (
            <div key={course.id} className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 transition-all hover:shadow-2xl">
              <div className="h-56 overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <span className="text-[10px] font-black tracking-widest text-blue-600 uppercase mb-3 block">{course.tag}</span>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{course.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-8">
                  {course.description}
                </p>
                <a href="#contact" className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm hover:gap-3 transition-all">
                  Learn More <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center md:hidden">
          <a href="#contact" className="text-blue-600 font-bold flex items-center justify-center gap-2">
            View All Courses <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Courses;
