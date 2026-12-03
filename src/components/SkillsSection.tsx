import { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function SkillsSection() {
  const { skills } = usePortfolio();
  const [activeTab, setActiveTab] = useState<string>('development');
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const tabs = [
    { id: 'development', label: '💻 Development', emoji: '💻' },
    { id: 'design', label: '🎨 Design', emoji: '🎨' },
    { id: 'data', label: '📊 Data', emoji: '📊' },
    { id: 'tools', label: '🛠️ Tools', emoji: '🛠️' },
  ];

  const filtered = skills.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-20 md:py-32 bg-dark-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
          <p className="mt-4 text-dark-400 max-w-2xl mx-auto">
            A comprehensive toolkit spanning development, design, and data analysis
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-dark-800 text-dark-400 hover:text-white hover:bg-dark-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {filtered.map((skill, i) => (
            <div key={skill.name} className="glass-card rounded-xl p-5 card-hover" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex justify-between items-center mb-3">
                <span className="font-semibold text-white">{skill.name}</span>
                <span className="text-primary-400 font-bold text-sm">{skill.level}%</span>
              </div>
              <div className="w-full h-3 bg-dark-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-600 to-accent-500 skill-bar"
                  style={{ width: visible ? `${skill.level}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
