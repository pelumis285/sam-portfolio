import { ArrowDown, Download, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function HeroSection() {
  const { settings } = usePortfolio();

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-3xl" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        {/* Floating code snippets */}
        <div className="absolute top-32 right-20 text-primary-500/20 font-mono text-sm hidden lg:block animate-float" style={{ animationDelay: '0.5s' }}>
          {'<div className="portfolio">'}
        </div>
        <div className="absolute bottom-40 left-20 text-accent-500/20 font-mono text-sm hidden lg:block animate-float" style={{ animationDelay: '2s' }}>
          {'const skills = ["React", "WordPress"];'}
        </div>
        <div className="absolute top-60 left-40 text-primary-400/15 font-mono text-xs hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
          {'function createAmazingWebsite() { }'}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for opportunities
              </div>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Hi, I'm{' '}
              <span className="gradient-text block sm:inline">Samuel</span>
            </h1>
            
            <p className="mt-4 text-lg sm:text-xl md:text-2xl text-dark-300 font-light animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {settings.heroSubtitle}
            </p>
            
            <p className="mt-6 text-dark-400 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              Crafting beautiful digital experiences through code, design, and data-driven insights.
              Based in Barrie, Ontario, Canada 🇨🇦
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <a
                href={settings.driveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-accent-500 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-1"
              >
                <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                View My Work
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-8 py-4 border border-dark-600 hover:border-primary-500 text-white font-semibold rounded-xl hover:bg-primary-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <Download className="w-5 h-5" />
                Get in Touch
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-8 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '1s' }}>
              {[
                { value: '3+', label: 'Years Experience' },
                { value: '15+', label: 'Projects Done' },
                { value: '10+', label: 'Happy Clients' },
              ].map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-dark-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-shrink-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border-2 border-primary-500/30 animate-pulse-glow">
                <img
                  src="/images/samuel-profile.jpg"
                  alt="Samuel Oluwapelumi Animashaun"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary-500/30 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-accent-500/30 rounded-2xl -z-10" />
              
              {/* Floating badges */}
              <div className="absolute -right-6 top-8 glass-card px-3 py-2 rounded-xl animate-float">
                <span className="text-2xl">💻</span>
                <span className="text-xs text-dark-300 ml-1">Developer</span>
              </div>
              <div className="absolute -left-6 bottom-20 glass-card px-3 py-2 rounded-xl animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">🎨</span>
                <span className="text-xs text-dark-300 ml-1">Designer</span>
              </div>
              <div className="absolute -right-4 bottom-8 glass-card px-3 py-2 rounded-xl animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-2xl">📊</span>
                <span className="text-xs text-dark-300 ml-1">Analyst</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>
          <ArrowDown className="w-6 h-6 text-dark-400" />
        </a>
      </div>
    </section>
  );
}
