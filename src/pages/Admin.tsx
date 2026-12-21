import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Code2, FolderOpen, LogOut, Plus, Save, Settings, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { Project, SiteSettings } from '../data/portfolioData';

type Tab = 'projects' | 'settings';
type ProjectDraft = Omit<Project, 'id'>;

const emptyProject: ProjectDraft = {
  title: '',
  category: 'web',
  description: '',
  image: '',
  tags: [],
  link: '',
  featured: false,
};

export default function Admin() {
  const { portfolioData, projects, settings, savePortfolioData } = usePortfolio();
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<Tab>('projects');
  const [message, setMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const [projectForm, setProjectForm] = useState<ProjectDraft>(emptyProject);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tagText, setTagText] = useState('');
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);

  useEffect(() => {
    fetch('/api/auth/status', { credentials: 'same-origin' })
      .then((response) => response.json())
      .then((data) => setAuthenticated(Boolean(data.authenticated)))
      .catch(() => setAuthenticated(false));
  }, []);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  const signIn = async (event: FormEvent) => {
    event.preventDefault();
    setLoginError('');

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
      setLoginError(data?.message || 'Unable to sign in.');
      return;
    }

    setPassword('');
    setAuthenticated(true);
  };

  const signOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    setAuthenticated(false);
  };

  const save = async (value: Parameters<typeof savePortfolioData>[0], successMessage: string) => {
    setMessage('');
    setSaveError('');
    try {
      await savePortfolioData(value);
      setMessage(successMessage);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Unable to save changes.');
    }
  };

  const resetProjectForm = () => {
    setProjectForm(emptyProject);
    setEditingId(null);
    setTagText('');
  };

  const submitProject = async (event: FormEvent) => {
    event.preventDefault();
    const nextProjects = editingId
      ? projects.map((project) => project.id === editingId ? { ...projectForm, id: editingId } : project)
      : [...projects, { ...projectForm, id: crypto.randomUUID() }];

    await save({ projects: nextProjects }, editingId ? 'Project updated.' : 'Project added.');
    resetProjectForm();
  };

  const editProject = (project: Project) => {
    setProjectForm({
      title: project.title,
      category: project.category,
      description: project.description,
      image: project.image,
      tags: project.tags,
      link: project.link || '',
      featured: project.featured,
    });
    setEditingId(project.id);
    setTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProject = async (id: string) => {
    if (!window.confirm('Delete this project?')) return;
    await save({ projects: projects.filter((project) => project.id !== id) }, 'Project deleted.');
  };

  const addTag = () => {
    const tag = tagText.trim();
    if (tag && !projectForm.tags.includes(tag)) {
      setProjectForm({ ...projectForm, tags: [...projectForm.tags, tag] });
      setTagText('');
    }
  };

  if (authenticated === null) {
    return <main className="min-h-screen bg-dark-950" aria-label="Loading admin" />;
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-dark-950 px-4 py-16 text-white">
        <section className="mx-auto max-w-md glass-card rounded-2xl p-8">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500">
              <Code2 className="h-8 w-8 text-white" />
            </div>
            <h1 className="font-display text-3xl font-bold">Portfolio Admin</h1>
            <p className="mt-2 text-dark-400">Sign in to manage your portfolio content.</p>
          </div>
          <form className="space-y-5" onSubmit={signIn}>
            {loginError && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{loginError}</p>}
            <label className="block text-sm font-medium text-dark-300">
              Username
              <input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800/50 px-4 py-3 text-white outline-none focus:border-primary-500" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
            </label>
            <label className="block text-sm font-medium text-dark-300">
              Password
              <input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800/50 px-4 py-3 text-white outline-none focus:border-primary-500" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
            </label>
            <button className="w-full rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 py-3 font-semibold text-white transition hover:from-primary-500 hover:to-accent-500" type="submit">Sign in</button>
            <Link to="/" className="block text-center text-sm text-dark-400 hover:text-white">Back to portfolio</Link>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-dark-950 text-white">
      <header className="border-b border-dark-800 bg-dark-900/90 px-4 py-4 backdrop-blur md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div><h1 className="font-display text-xl font-bold">Portfolio Admin</h1><p className="text-sm text-dark-400">Changes save securely to the server.</p></div>
          <div className="flex items-center gap-3">
            <Link to="/" className="rounded-lg border border-dark-700 px-3 py-2 text-sm font-medium text-dark-200 hover:bg-dark-800">View site</Link>
            <button onClick={signOut} className="flex items-center gap-2 rounded-lg border border-dark-700 px-3 py-2 text-sm font-medium text-dark-200 hover:bg-dark-800"><LogOut className="h-4 w-4" />Logout</button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[190px_1fr] md:px-8">
        <aside className="flex gap-2 md:flex-col">
          <button onClick={() => setTab('projects')} className={`flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold ${tab === 'projects' ? 'bg-primary-600 text-white' : 'bg-dark-900 text-dark-300 hover:bg-dark-800'}`}><FolderOpen className="h-4 w-4" />Projects</button>
          <button onClick={() => setTab('settings')} className={`flex items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold ${tab === 'settings' ? 'bg-primary-600 text-white' : 'bg-dark-900 text-dark-300 hover:bg-dark-800'}`}><Settings className="h-4 w-4" />Site settings</button>
        </aside>

        <section className="space-y-6">
          {message && <p className="flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-green-200"><Check className="h-4 w-4" />{message}</p>}
          {saveError && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">{saveError}</p>}

          {tab === 'projects' && <>
            <form onSubmit={submitProject} className="glass-card rounded-2xl p-6">
              <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-xl font-bold">{editingId ? 'Edit project' : 'Add project'}</h2>{editingId && <button type="button" onClick={resetProjectForm} className="text-sm text-dark-400 hover:text-white">Cancel edit</button>}</div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm text-dark-300">Title<input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={projectForm.title} onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })} required /></label>
                <label className="text-sm text-dark-300">Category<select className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={projectForm.category} onChange={(event) => setProjectForm({ ...projectForm, category: event.target.value as Project['category'] })}><option value="web">Web</option><option value="data">Data</option><option value="graphic">Graphic design</option></select></label>
                <label className="text-sm text-dark-300 md:col-span-2">Image URL<input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={projectForm.image} onChange={(event) => setProjectForm({ ...projectForm, image: event.target.value })} required /></label>
                <label className="text-sm text-dark-300 md:col-span-2">Project link<input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={projectForm.link} onChange={(event) => setProjectForm({ ...projectForm, link: event.target.value })} /></label>
                <label className="text-sm text-dark-300 md:col-span-2">Description<textarea className="mt-2 min-h-28 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={projectForm.description} onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} required /></label>
              </div>
              <div className="mt-4"><p className="text-sm text-dark-300">Tags</p><div className="mt-2 flex gap-2"><input className="min-w-0 flex-1 rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={tagText} onChange={(event) => setTagText(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addTag(); } }} placeholder="e.g. React" /><button type="button" onClick={addTag} className="rounded-xl border border-dark-700 px-3 py-2 text-sm hover:bg-dark-800">Add tag</button></div><div className="mt-3 flex flex-wrap gap-2">{projectForm.tags.map((tag) => <button type="button" key={tag} onClick={() => setProjectForm({ ...projectForm, tags: projectForm.tags.filter((item) => item !== tag) })} className="rounded-full bg-primary-500/20 px-3 py-1 text-xs text-primary-200">{tag} ×</button>)}</div></div>
              <label className="mt-4 flex items-center gap-2 text-sm text-dark-300"><input type="checkbox" checked={projectForm.featured} onChange={(event) => setProjectForm({ ...projectForm, featured: event.target.checked })} />Feature this project</label>
              <button className="mt-6 flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 font-semibold hover:bg-primary-500" type="submit"><Save className="h-4 w-4" />{editingId ? 'Save project' : 'Add project'}</button>
            </form>

            <section className="glass-card rounded-2xl p-6"><h2 className="mb-4 font-display text-xl font-bold">Current projects</h2><div className="space-y-3">{projects.map((project) => <article key={project.id} className="flex flex-col gap-3 rounded-xl border border-dark-800 bg-dark-900/50 p-4 sm:flex-row sm:items-center"><img src={project.image} alt="" className="h-14 w-20 rounded-lg object-cover" /><div className="min-w-0 flex-1"><h3 className="font-semibold">{project.title}</h3><p className="truncate text-sm text-dark-400">{project.description}</p></div><div className="flex gap-2"><button onClick={() => editProject(project)} className="rounded-lg border border-dark-700 px-3 py-2 text-sm hover:bg-dark-800">Edit</button><button onClick={() => deleteProject(project.id)} className="rounded-lg border border-red-500/30 px-3 py-2 text-sm text-red-300 hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></button></div></article>)}</div></section>
          </>}

          {tab === 'settings' && <form onSubmit={(event) => { event.preventDefault(); void save({ settings: settingsForm }, 'Site settings saved.'); }} className="glass-card rounded-2xl p-6 space-y-4"><h2 className="font-display text-xl font-bold">Site settings</h2><label className="block text-sm text-dark-300">Hero title<input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={settingsForm.heroTitle} onChange={(event) => setSettingsForm({ ...settingsForm, heroTitle: event.target.value })} /></label><label className="block text-sm text-dark-300">Hero subtitle<input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={settingsForm.heroSubtitle} onChange={(event) => setSettingsForm({ ...settingsForm, heroSubtitle: event.target.value })} /></label><label className="block text-sm text-dark-300">About text<textarea className="mt-2 min-h-32 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={settingsForm.aboutText} onChange={(event) => setSettingsForm({ ...settingsForm, aboutText: event.target.value })} /></label><label className="block text-sm text-dark-300">Email<input className="mt-2 w-full rounded-xl border border-dark-700 bg-dark-800 px-3 py-2 text-white" value={settingsForm.email} onChange={(event) => setSettingsForm({ ...settingsForm, email: event.target.value })} /></label><button className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 font-semibold hover:bg-primary-500" type="submit"><Save className="h-4 w-4" />Save settings</button></form>}
        </section>
      </div>
    </main>
  );
}
