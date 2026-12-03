import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home, Settings, FolderOpen, BarChart3, Award, MessageSquare,
  Save, Plus, Trash2, Edit3, X, Check, Eye, Code2, LogOut,
  RefreshCw
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { Project, Experience, Testimonial } from '../data/portfolioData';

type Tab = 'dashboard' | 'settings' | 'projects' | 'experience' | 'skills' | 'testimonials';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === 'samuel' && loginData.password === 'admin123') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use: samuel / admin123');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-4">
              <Code2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-display text-3xl font-bold text-white">Admin Login</h1>
            <p className="text-dark-400 mt-2">Sign in to manage your portfolio</p>
          </div>
          <form onSubmit={handleLogin} className="glass-card rounded-2xl p-8 space-y-5">
            {loginError && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
                {loginError}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">Username</label>
              <input
                type="text"
                value={loginData.username}
                onChange={e => setLoginData({ ...loginData, username: e.target.value })}
                className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 focus:outline-none"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-accent-500 text-white font-semibold rounded-xl transition-all"
            >
              Sign In
            </button>
            <Link to="/" className="block text-center text-dark-400 hover:text-primary-400 text-sm transition-colors">
              ← Back to Portfolio
            </Link>
          </form>
        </div>
      </div>
    );
  }

  const sidebarItems: { id: Tab; label: string; icon: typeof Home }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'settings', label: 'Site Settings', icon: Settings },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'experience', label: 'Experience', icon: BarChart3 },
    { id: 'skills', label: 'Skills', icon: Award },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-dark-900 border-r border-dark-800 transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-dark-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            {sidebarOpen && <span className="font-display font-bold text-white">Admin Panel</span>}
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-primary-600/20 text-primary-400 border border-primary-500/30'
                  : 'text-dark-400 hover:bg-dark-800 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-dark-800 space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-dark-400 hover:bg-dark-800 hover:text-white transition-all"
          >
            <Eye className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && 'View Site'}
          </Link>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <header className="bg-dark-900/50 backdrop-blur-md border-b border-dark-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-dark-400 hover:text-white transition-colors">
              <Edit3 className="w-5 h-5" />
            </button>
            <h1 className="font-display text-xl font-semibold text-white capitalize">{activeTab}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-dark-400 text-sm">Welcome, Samuel</span>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-sm font-bold">
              S
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'settings' && <SettingsTab />}
          {activeTab === 'projects' && <ProjectsTab />}
          {activeTab === 'experience' && <ExperienceTab />}
          {activeTab === 'skills' && <SkillsTab />}
          {activeTab === 'testimonials' && <TestimonialsTab />}
        </div>
      </main>
    </div>
  );
}

// Dashboard Tab
function DashboardTab() {
  const { projects, skills, experiences, testimonials } = usePortfolio();
  
  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FolderOpen, color: 'from-primary-500 to-primary-600' },
    { label: 'Skills', value: skills.length, icon: Award, color: 'from-accent-500 to-accent-600' },
    { label: 'Experiences', value: experiences.length, icon: BarChart3, color: 'from-green-500 to-green-600' },
    { label: 'Testimonials', value: testimonials.length, icon: MessageSquare, color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            <p className="text-dark-400 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          <a href="https://drive.google.com/drive/folders/1Hdg24oR_h4m1pJDXzS6PKBxEjkV5NYA2?usp=drive_link" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 bg-dark-800 rounded-xl hover:bg-dark-700 transition-colors group">
            <FolderOpen className="w-5 h-5 text-primary-400" />
            <span className="text-dark-200 text-sm group-hover:text-white">Open Google Drive</span>
          </a>
          <Link to="/" className="flex items-center gap-3 p-4 bg-dark-800 rounded-xl hover:bg-dark-700 transition-colors group">
            <Eye className="w-5 h-5 text-accent-400" />
            <span className="text-dark-200 text-sm group-hover:text-white">Preview Website</span>
          </Link>
          <button className="flex items-center gap-3 p-4 bg-dark-800 rounded-xl hover:bg-dark-700 transition-colors group text-left"
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}>
            <RefreshCw className="w-5 h-5 text-red-400" />
            <span className="text-dark-200 text-sm group-hover:text-white">Reset All Data</span>
          </button>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4">Recent Projects</h3>
        <div className="space-y-3">
          {projects.slice(0, 5).map(project => (
            <div key={project.id} className="flex items-center justify-between p-3 bg-dark-800 rounded-xl">
              <div className="flex items-center gap-3">
                <img src={project.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div>
                  <h4 className="text-white text-sm font-medium">{project.title}</h4>
                  <p className="text-dark-400 text-xs capitalize">{project.category}</p>
                </div>
              </div>
              {project.featured && <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-1 rounded-full">Featured</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Settings Tab
function SettingsTab() {
  const { settings, updateSettings, savePortfolioData, portfolioData } = usePortfolio();
const [form, setForm] = useState(settings);
const [saved, setSaved] = useState(false);

const handleSave = async () => {
  // 1. Update the UI
  updateSettings(form);
  
  // 2. Save everything to the Cloud Database
  await savePortfolioData({ 
    ...portfolioData, 
    settings: form 
  });

  setSaved(true);
  setTimeout(() => setSaved(false), 2000);
};

  return (
    <div className="max-w-3xl space-y-6">
      <div className="glass-card rounded-xl p-6 space-y-5">
        <h3 className="font-display text-lg font-semibold text-white">General Settings</h3>
        
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-2">Hero Title</label>
          <input type="text" value={form.heroTitle} onChange={e => setForm({...form, heroTitle: e.target.value})}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-2">Hero Subtitle</label>
          <input type="text" value={form.heroSubtitle} onChange={e => setForm({...form, heroSubtitle: e.target.value})}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-2">About Text</label>
          <textarea rows={5} value={form.aboutText} onChange={e => setForm({...form, aboutText: e.target.value})}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none resize-none" />
        </div>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-5">
        <h3 className="font-display text-lg font-semibold text-white">Contact Information</h3>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2">Phone</label>
            <input type="text" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
              className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-2">Address</label>
          <input type="text" value={form.address} onChange={e => setForm({...form, address: e.target.value})}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-2">Google Drive Link</label>
          <input type="url" value={form.driveLink} onChange={e => setForm({...form, driveLink: e.target.value})}
            className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
        </div>
      </div>

      <button onClick={handleSave}
        className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
          saved ? 'bg-green-600 text-white' : 'bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:from-primary-500 hover:to-accent-500'
        }`}>
        {saved ? <><Check className="w-5 h-5" /> Saved!</> : <><Save className="w-5 h-5" /> Save Settings</>}
      </button>
    </div>
  );
}

// Projects Tab
function ProjectsTab() {
  // 1. We pull in the cloud save function and the current full portfolio data
  const { projects, updateProjects, addProject, removeProject, savePortfolioData, portfolioData } = usePortfolio();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Project, 'id'>>({
    title: '', category: 'web', description: '', image: '', tags: [], link: '', featured: false
  });
  const [tagInput, setTagInput] = useState('');

  const resetForm = () => {
    setForm({ title: '', category: 'web', description: '', image: '', tags: [], link: '', featured: false });
    setTagInput('');
    setEditingId(null);
    setShowForm(false);
  };

  // 2. Updated handleSubmit to be 'async' and save to IONOS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let updatedProjectsList;

    if (editingId) {
      updatedProjectsList = projects.map(p => p.id === editingId ? { ...form, id: editingId } : p);
    } else {
      updatedProjectsList = [...projects, { ...form, id: Date.now().toString() }];
    }

    // Update the local screen state
    updateProjects(updatedProjectsList);

    // CRITICAL: Save the entire updated portfolio to your Ubuntu server
    const fullDataToSave = { 
      ...portfolioData, 
      projects: updatedProjectsList 
    };
    
    await savePortfolioData(fullDataToSave);
    resetForm();
  };

  const startEdit = (project: Project) => {
    setForm({ title: project.title, category: project.category, description: project.description, image: project.image, tags: project.tags, link: project.link, featured: project.featured });
    setEditingId(project.id);
    setShowForm(true);
  };

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm({ ...form, tags: [...form.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

const handleRemove = async (id: string) => {
  const updatedProjectsList = projects.filter(p => p.id !== id);
  updateProjects(updatedProjectsList); // Update screen
  
  await savePortfolioData({ 
    ...portfolioData, 
    projects: updatedProjectsList 
  }); // Save to Cloud
};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Manage Projects ({projects.length})</h3>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-white">{editingId ? 'Edit Project' : 'Add New Project'}</h4>
            <button type="button" onClick={resetForm} className="text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1">Title</label>
              <input type="text" required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Category</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value as Project['category']})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none">
                <option value="web">Web Development</option>
                <option value="graphic">Graphic Design</option>
                <option value="data">Data Analysis</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-dark-300 mb-1">Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none resize-none" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1">Image URL</label>
              <input type="url" value={form.image} onChange={e => setForm({...form, image: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Project Link</label>
              <input type="url" value={form.link} onChange={e => setForm({...form, link: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-dark-300 mb-1">Tags</label>
            <div className="flex gap-2 mb-2 flex-wrap">
              {form.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-md flex items-center gap-1">
                  {tag}
                  <button type="button" onClick={() => setForm({...form, tags: form.tags.filter(t => t !== tag)})} className="hover:text-red-400">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                className="flex-1 px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" placeholder="Add tag..." />
              <button type="button" onClick={addTag} className="px-4 py-2 bg-dark-700 text-white rounded-xl hover:bg-dark-600">Add</button>
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})}
              className="w-4 h-4 rounded bg-dark-800 border-dark-600 text-primary-500 focus:ring-primary-500" />
            <span className="text-dark-300 text-sm">Featured Project</span>
          </label>
          <button type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
            <Save className="w-4 h-4" /> {editingId ? 'Update Project' : 'Add Project'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {projects.map(project => (
          <div key={project.id} className="glass-card rounded-xl p-4 flex items-center gap-4">
            <img src={project.image} alt="" className="w-16 h-12 rounded-lg object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium truncate">{project.title}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-dark-400 capitalize">{project.category}</span>
                {project.featured && <span className="text-xs bg-primary-500/20 text-primary-400 px-2 rounded-full">Featured</span>}
              </div>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => startEdit(project)} className="p-2 text-dark-400 hover:text-primary-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => handleRemove(project.id)} className="p-2 text-dark-400 hover:text-red-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Experience Tab
function ExperienceTab() {
  const { experiences, updateExperiences, addExperience, removeExperience, savePortfolioData, portfolioData } = usePortfolio();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Experience, 'id'>>({
    title: '', company: '', location: '', period: '', description: '', type: 'work'
  });

  const resetForm = () => {
    setForm({ title: '', company: '', location: '', period: '', description: '', type: 'work' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let updatedExperiencesList;

    if (editingId) {
      updatedExperiencesList = experiences.map(exp => exp.id === editingId ? { ...form, id: editingId } : exp);
    } else {
      updatedExperiencesList = [...experiences, { ...form, id: Date.now().toString() }];
    }

    // 1. Update the screen
    updateExperiences(updatedExperiencesList);

    // 2. Save entire updated portfolio to Cloud
    await savePortfolioData({ 
      ...portfolioData, 
      experiences: updatedExperiencesList 
    });

    resetForm();
  };

  const startEdit = (exp: Experience) => {
    setForm({ title: exp.title, company: exp.company, location: exp.location, period: exp.period, description: exp.description, type: exp.type });
    setEditingId(exp.id);
    setShowForm(true);
  };

  const typeIcons = { work: '💼', education: '🎓', certification: '🏆' };


const handleRemove = async (id: string) => {
  if (!window.confirm("Are you sure you want to delete this experience?")) return;

  const updatedExperiencesList = experiences.filter(exp => exp.id !== id);
  
  // 1. Update UI
  updateExperiences(updatedExperiencesList);
  
  // 2. Save to IONOS Cloud
  await savePortfolioData({ 
    ...portfolioData, 
    experiences: updatedExperiencesList 
  });
};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Manage Experience ({experiences.length})</h3>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Entry
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-white">{editingId ? 'Edit Entry' : 'Add New Entry'}</h4>
            <button type="button" onClick={resetForm} className="text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1">Title</label>
              <input type="text" required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Type</label>
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value as Experience['type']})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none">
                <option value="work">Work Experience</option>
                <option value="education">Education</option>
                <option value="certification">Certification</option>
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1">Company/Institution</label>
              <input type="text" required value={form.company} onChange={e => setForm({...form, company: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Location</label>
              <input type="text" value={form.location} onChange={e => setForm({...form, location: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Period</label>
              <input type="text" value={form.period} onChange={e => setForm({...form, period: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" placeholder="e.g. Jan 2023 – Present" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-dark-300 mb-1">Description</label>
            <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none resize-none" />
          </div>
          <button type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
            <Save className="w-4 h-4" /> {editingId ? 'Update' : 'Add Entry'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {experiences.map(exp => (
          <div key={exp.id} className="glass-card rounded-xl p-4 flex items-center gap-4">
            <span className="text-2xl flex-shrink-0">{typeIcons[exp.type]}</span>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium truncate">{exp.title}</h4>
              <p className="text-dark-400 text-sm truncate">{exp.company} • {exp.period}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => startEdit(exp)} className="p-2 text-dark-400 hover:text-primary-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => handleRemove(exp.id)} className="p-2 text-dark-400 hover:text-red-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Skills Tab
function SkillsTab() {
  // 1. Added savePortfolioData and portfolioData here
  const { skills, updateSkills, savePortfolioData, portfolioData } = usePortfolio();
  const [showForm, setShowForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [form, setForm] = useState<{ name: string; level: number; category: 'development' | 'design' | 'data' | 'tools' }>({ 
    name: '', level: 80, category: 'development' 
  });

  // 2. Made handleSubmit async to save to IONOS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let updatedSkillsList;

    if (editingIndex !== null) {
      updatedSkillsList = [...skills];
      updatedSkillsList[editingIndex] = form;
    } else {
      updatedSkillsList = [...skills, form];
    }

    // Update UI
    updateSkills(updatedSkillsList);

    // CRITICAL: Save to your Ubuntu Cloud
    await savePortfolioData({
      ...portfolioData,
      skills: updatedSkillsList
    });

    setForm({ name: '', level: 80, category: 'development' });
    setEditingIndex(null);
    setShowForm(false);
  };

  // 3. Made removeSkill async to make deletions permanent
  const removeSkill = async (index: number) => {
    if (!window.confirm("Delete this skill?")) return;

    const updatedSkillsList = skills.filter((_, i) => i !== index);
    
    // Update UI
    updateSkills(updatedSkillsList);

    // Save deletion to Cloud
    await savePortfolioData({
      ...portfolioData,
      skills: updatedSkillsList
    });
  };

  const categoryColors: Record<string, string> = {
    development: 'text-blue-400 bg-blue-500/10',
    design: 'text-pink-400 bg-pink-500/10',
    data: 'text-green-400 bg-green-500/10',
    tools: 'text-yellow-400 bg-yellow-500/10',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Manage Skills ({skills.length})</h3>
        <button onClick={() => { setForm({ name: '', level: 80, category: 'development' }); setEditingIndex(null); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Skill
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-white">{editingIndex !== null ? 'Edit Skill' : 'Add New Skill'}</h4>
            <button type="button" onClick={() => setShowForm(false)} className="text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1">Skill Name</label>
              <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Level ({form.level}%)</label>
              <input type="range" min="0" max="100" value={form.level} onChange={e => setForm({...form, level: parseInt(e.target.value)})}
                className="w-full mt-2 accent-primary-500" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Category</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value as typeof form.category})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none">
                <option value="development">Development</option>
                <option value="design">Design</option>
                <option value="data">Data</option>
                <option value="tools">Tools</option>
              </select>
            </div>
          </div>
          <button type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
            <Save className="w-4 h-4" /> {editingIndex !== null ? 'Update' : 'Add Skill'}
          </button>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        {skills.map((skill, i) => (
          <div key={i} className="glass-card rounded-xl p-4 flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-medium text-sm">{skill.name}</h4>
                <span className={`text-xs px-2 py-1 rounded-full capitalize ${categoryColors[skill.category]}`}>{skill.category}</span>
              </div>
              <div className="w-full h-2 bg-dark-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary-600 to-accent-500 rounded-full" style={{ width: `${skill.level}%` }} />
              </div>
              <span className="text-xs text-dark-400 mt-1 block">{skill.level}%</span>
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button onClick={() => { setForm(skill); setEditingIndex(i); setShowForm(true); }}
                className="p-2 text-dark-400 hover:text-primary-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => removeSkill(i)}
                className="p-2 text-dark-400 hover:text-red-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Testimonials Tab
function TestimonialsTab() {
  // 1. Added savePortfolioData and portfolioData here
  const { testimonials, updateTestimonials, savePortfolioData, portfolioData } = usePortfolio();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Testimonial, 'id'>>({ name: '', role: '', content: '', avatar: '👤' });

  const emojis = ['👨‍💼', '👩‍💻', '👨‍🎨', '👩‍🔬', '👨‍🏫', '👩‍💼', '🧑‍💻', '👤'];

  const resetForm = () => {
    setForm({ name: '', role: '', content: '', avatar: '👤' });
    setEditingId(null);
    setShowForm(false);
  };

  // 2. Made handleSubmit async to save to your Ubuntu/IONOS Server
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let updatedList;

    if (editingId) {
      updatedList = testimonials.map(t => t.id === editingId ? { ...form, id: editingId } : t);
    } else {
      updatedList = [...testimonials, { ...form, id: Date.now().toString() }];
    }

    // Update UI locally
    updateTestimonials(updatedList);

    // CRITICAL: Save everything to your Cloud Database
    await savePortfolioData({
      ...portfolioData,
      testimonials: updatedList
    });

    resetForm();
  };

  // 3. Added handleRemove for permanent deletion
  const handleRemove = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;

    const updatedList = testimonials.filter(t => t.id !== id);
    
    // Update UI locally
    updateTestimonials(updatedList);

    // Save deletion to Cloud
    await savePortfolioData({
      ...portfolioData,
      testimonials: updatedList
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Manage Testimonials ({testimonials.length})</h3>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-white">{editingId ? 'Edit Testimonial' : 'Add New Testimonial'}</h4>
            <button type="button" onClick={resetForm} className="text-dark-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-dark-300 mb-1">Name</label>
              <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-dark-300 mb-1">Role</label>
              <input type="text" required value={form.role} onChange={e => setForm({...form, role: e.target.value})}
                className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-dark-300 mb-1">Avatar Emoji</label>
            <div className="flex gap-2 flex-wrap">
              {emojis.map(emoji => (
                <button key={emoji} type="button" onClick={() => setForm({...form, avatar: emoji})}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${form.avatar === emoji ? 'bg-primary-500/30 border border-primary-500' : 'bg-dark-800 hover:bg-dark-700'}`}>
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-dark-300 mb-1">Testimonial Content</label>
            <textarea rows={3} required value={form.content} onChange={e => setForm({...form, content: e.target.value})}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-700 rounded-xl text-white focus:border-primary-500 focus:outline-none resize-none" />
          </div>
          <button type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-colors">
            <Save className="w-4 h-4" /> {editingId ? 'Update' : 'Add Testimonial'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {testimonials.map(t => (
          <div key={t.id} className="glass-card rounded-xl p-4 flex items-start gap-4">
            <span className="text-3xl flex-shrink-0">{t.avatar}</span>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium">{t.name}</h4>
              <p className="text-primary-400 text-sm">{t.role}</p>
              <p className="text-dark-300 text-sm mt-2 line-clamp-2">"{t.content}"</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => { setForm({ name: t.name, role: t.role, content: t.content, avatar: t.avatar }); setEditingId(t.id); setShowForm(true); }}
                className="p-2 text-dark-400 hover:text-primary-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Edit3 className="w-4 h-4" />
              </button>
              <button onClick={() => handleRemove(t.id)}
                className="p-2 text-dark-400 hover:text-red-400 hover:bg-dark-800 rounded-lg transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}