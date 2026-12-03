import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function TestimonialsSection() {
  const { testimonials } = usePortfolio();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 md:py-32 bg-dark-950 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </div>

        <div className="relative">
          <div className="glass-card rounded-2xl p-8 md:p-12 text-center">
            <Quote className="w-12 h-12 text-primary-500/30 mx-auto mb-6" />
            <p className="text-lg md:text-xl text-dark-200 leading-relaxed mb-8 italic">
              "{testimonials[current]?.content}"
            </p>
            <div className="flex flex-col items-center">
              <div className="text-4xl mb-3">{testimonials[current]?.avatar}</div>
              <h4 className="font-display font-semibold text-white">{testimonials[current]?.name}</h4>
              <p className="text-primary-400 text-sm">{testimonials[current]?.role}</p>
            </div>
          </div>

          {testimonials.length > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-dark-800 hover:bg-primary-600 text-dark-300 hover:text-white flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === current ? 'w-6 bg-primary-500' : 'bg-dark-600'}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrent(prev => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-dark-800 hover:bg-primary-600 text-dark-300 hover:text-white flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
