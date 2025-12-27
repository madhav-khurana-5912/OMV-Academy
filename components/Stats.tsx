
import React from 'react';
import { Star } from 'lucide-react';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="bg-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center flex flex-col items-center">
              <div className="flex items-center gap-2 mb-1">
                {stat.isRating && <Star className="text-yellow-400 w-6 h-6" fill="currentColor" />}
                <span className="text-3xl lg:text-4xl font-extrabold text-blue-800">{stat.value}</span>
              </div>
              <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
