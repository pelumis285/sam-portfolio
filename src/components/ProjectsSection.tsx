import { useState } from 'react';
import { ExternalLink, FileText, FolderOpen } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function ProjectsSection() {
  const { projects, settings } = usePortfolio();
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'graphic', label: 'Graphic Design' },
    { id: 'data', label: 'Data Analysis' },
  ];

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 md:py-32 bg-dark-950 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="mt-4 w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
          <p className="mt-4 text-dark-400 max-w-2xl mx-auto">
            A showcase of my work across web development, graphic design, and data analysis
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-dark-800 text-dark-400 hover:text-white hover:bg-dark-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div key={project.id} className="glass-card rounded-2xl overflow-hidden card-hover group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-500 transition-colors flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" /> View Project
                    </a>
                  )}
                </div>
                {project.featured && (
                  <div className="absolute top-3 right-3 px-3 py-1 bg-primary-600/90 text-white text-xs font-semibold rounded-full">
                    ⭐ Featured
                  </div>
                )}
                <div className="absolute top-3 left-3 px-3 py-1 bg-dark-900/80 text-dark-200 text-xs font-medium rounded-full capitalize">
                  {project.category === 'web' ? '🌐 Web' : project.category === 'graphic' ? '🎨 Design' : '📊 Data'}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="px-2 py-1 bg-dark-800 text-dark-300 text-xs rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.attachments && project.attachments.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.attachments.map((attachment) => (
                      <a key={attachment.id} href={attachment.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-primary-500/30 px-2 py-1 text-xs text-primary-300 hover:bg-primary-500/10">
                        <FileText className="h-3 w-3" /> {attachment.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* View All on Google Drive */}
        <div className="mt-12 text-center">
          <a
            href={settings.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 text-white font-semibold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-1"
          >
            <FolderOpen className="w-5 h-5" />
            View All Projects on Google Drive
            <ExternalLink className="w-4 h-4" />
          </a>
          <p className="mt-3 text-dark-500 text-sm">
            Access my complete portfolio including all projects, designs, and analyses
          </p>
        </div>
      </div>
    </section>
  );
}
