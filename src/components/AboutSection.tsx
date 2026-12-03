import { Code, Palette, BarChart3, Users, Award, Briefcase } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function AboutSection() {
  const { settings } = usePortfolio();

  const highlights = [
    { icon: Code, title: 'Web Development', desc: 'WordPress, React, HTML/CSS, JavaScript, PHP' },
    { icon: Palette, title: 'Graphic Design', desc: 'Logos, Branding, Social Media, Animation' },
    { icon: BarChart3, title: 'Data Analysis', desc: 'SPSS, R, Python, Statistical Modeling' },
    { icon: Users, title: 'Team Leadership', desc: 'HR, Project Management, Team Building' },
    { icon: Award, title: 'Certifications', desc: 'Google, IBM, University of Michigan' },
    { icon: Briefcase, title: 'E-commerce', desc: 'Multi-vendor platforms, Product Management' },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-dark-950 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: About Text */}
          <div>
            <h3 className="font-display text-2xl font-semibold text-white mb-4">
              A Passionate <span className="text-primary-400">Multi-Disciplinary</span> Professional
            </h3>
            <p className="text-dark-300 leading-relaxed mb-6">
              {settings.aboutText}
            </p>
            <p className="text-dark-400 leading-relaxed mb-8">
              Recognized as a collaborative team player committed to continuous learning and self-improvement. 
              Currently based in Barrie, Ontario, Canada, and open to exciting opportunities in web development, 
              graphic design, and data analytics.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {['WordPress', 'React', 'Python', 'R', 'SPSS', 'Photoshop', 'Illustrator'].map((tag) => (
                <span key={tag} className="px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium hover:bg-primary-500/20 transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="glass-card rounded-xl p-5 card-hover group cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-3 group-hover:from-primary-500/40 group-hover:to-accent-500/40 transition-all">
                  <item.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                <p className="text-dark-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
