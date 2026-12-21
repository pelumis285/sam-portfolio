import { useState } from 'react';
import { Briefcase, GraduationCap, Award, MapPin, Calendar, FileText } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function ExperienceSection() {
  const { experiences } = usePortfolio();
  const [activeTab, setActiveTab] = useState<'work' | 'education' | 'certification'>('work');

  const tabs = [
    { id: 'work' as const, label: 'Work Experience', icon: Briefcase },
    { id: 'education' as const, label: 'Education', icon: GraduationCap },
    { id: 'certification' as const, label: 'Certifications', icon: Award },
  ];

  const filtered = experiences.filter(e => e.type === activeTab);

  return (
    <section id="experience" className="py-20 md:py-32 bg-dark-900 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            My <span className="gradient-text">Experience</span>
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-dark-800 text-dark-400 hover:text-white hover:bg-dark-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-primary-500 md:-translate-x-px" />
          
          <div className="space-y-8">
            {filtered.map((exp, i) => (
              <div key={exp.id} className={`relative flex flex-col md:flex-row gap-6 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-primary-500 rounded-full border-4 border-dark-900 -translate-x-1.5 mt-6 z-10" />
                
                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="glass-card rounded-xl p-6 card-hover">
                    <div className="flex items-center gap-2 text-primary-400 text-sm font-medium mb-2">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-dark-400 text-sm mb-3">
                      <span className="font-medium text-accent-400">{exp.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{exp.location}</span>
                    </div>
                    <p className="text-dark-300 text-sm leading-relaxed">{exp.description}</p>
                    {exp.attachments && exp.attachments.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.attachments.map((attachment) => (
                          <a key={attachment.id} href={attachment.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-primary-500/30 px-2 py-1 text-xs text-primary-300 hover:bg-primary-500/10">
                            <FileText className="h-3 w-3" /> {attachment.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
