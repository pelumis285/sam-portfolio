import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, Check, Code2, FileText, FolderOpen, LogOut, Pencil, Plus, Save, Settings, Trash2, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type { Experience, PortfolioAttachment, Project, SiteSettings, Skill } from '../data/portfolioData';
import AttachmentUploader from '../components/Admin/AttachmentUploader';

type Tab = 'projects' | 'experience' | 'skills' | 'settings';
type ProjectDraft = Omit<Project, 'id'>;
type ExperienceDraft = Omit<Experience, 'id'>;

const emptyProject: ProjectDraft = { title: '', category: 'web', description: '', image: '', tags: [], link: '', featured: false, attachments: [] };
const emptyExperience: ExperienceDraft = { title: '', company: '', location: '', period: '', description: '', type: 'work', attachments: [] };
const emptySkill: Skill = { name: '', level: 70, category: 'development' };

function newId() {
  return crypto.randomUUID();
}

export default function Admin() {
  const { portfolioData, projects, experiences, skills, settings, savePortfolioData } = usePortfolio();
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<Tab>('projects');
  const [notice, setNotice] = useState('');
  const [saveError, setSaveError] = useState('');
  const [projectForm, setProjectForm] = useState<ProjectDraft>(emptyProject);
  const [experienceForm, setExperienceForm] = useState<ExperienceDraft>(emptyExperience);
  const [skillForm, setSkillForm] = useState<Skill>(emptySkill);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [experienceId, setExperienceId] = useState<string | null>(null);
  const [skillIndex, setSkillIndex] = useState<number | null>(null);
  const [tagText, setTagText] = useState('');

  useEffect(() => {
    fetch('/api/auth/status', { credentials: 'same-origin' })
      .then((response) => response.json())
      .then((data) => setAuthenticated(Boolean(data.authenticated)))
      .catch(() => setAuthenticated(false));
  }, []);

  useEffect(() => setSettingsForm(settings), [settings]);

  const save = async (value: Partial<typeof portfolioData>, message: string) => {
    setNotice('');
    setSaveError('');
    try {
      await savePortfolioData(value);
      setNotice(message);
      return true;
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Unable to save changes.');
      return false;
    }
  };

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

  const addTag = () => {
    const tag = tagText.trim();
    if (tag && !projectForm.tags.includes(tag)) {
      setProjectForm({ ...projectForm, tags: [...projectForm.tags, tag] });
      setTagText('');
    }
  };

  const resetProject = () => {
    setProjectForm(emptyProject);
    setProjectId(null);
    setTagText('');
  };

  const submitProject = async (event: FormEvent) => {
    event.preventDefault();
    const next = projectId
      ? projects.map((project) => project.id === projectId ? { ...projectForm, id: projectId } : project)
      : [...projects, { ...projectForm, id: newId() }];
    if (await save({ projects: next }, projectId ? 'Project updated.' : 'Project added.')) resetProject();
  };

  const editProject = (project: Project) => {
    setProjectForm({ ...project, attachments: project.attachments || [] });
    setProjectId(project.id);
    setTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetExperience = () => {
    setExperienceForm(emptyExperience);
    setExperienceId(null);
  };

  const submitExperience = async (event: FormEvent) => {
    event.preventDefault();
    const next = experienceId
      ? experiences.map((experience) => experience.id === experienceId ? { ...experienceForm, id: experienceId } : experience)
      : [...experiences, { ...experienceForm, id: newId() }];
    if (await save({ experiences: next }, experienceId ? 'Entry updated.' : 'Entry added.')) resetExperience();
  };

  const editExperience = (experience: Experience) => {
    setExperienceForm({ ...experience, attachments: experience.attachments || [] });
    setExperienceId(experience.id);
    setTab('experience');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetSkill = () => {
    setSkillForm(emptySkill);
    setSkillIndex(null);
  };

  const submitSkill = async (event: FormEvent) => {
    event.preventDefault();
    const next = skillIndex === null
      ? [...skills, skillForm]
      : skills.map((skill, index) => index === skillIndex ? skillForm : skill);
    if (await save({ skills: next }, skillIndex === null ? 'Skill added.' : 'Skill updated.')) resetSkill();
  };

  if (authenticated === null) return <main className="min-h-screen bg-dark-950" />;

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-dark-950 px-4 py-12 text-white sm:py-20">
        <section className="mx-auto w-full max-w-md glass-card rounded-2xl p-5 sm:p-8">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500"><Code2 className="h-7 w-7" /></div>
            <h1 className="font-display text-3xl font-bold">Portfolio Admin</h1>
            <p className="mt-2 text-sm text-dark-400">Securely manage your portfolio content.</p>
          </div>
          <form onSubmit={signIn} className="space-y-4">
            {loginError && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{loginError}</p>}
            <Field label="Username"><input className="input" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required /></Field>
            <Field label="Password"><input className="input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></Field>
            <button className="primary-button w-full" type="submit">Sign in</button>
            <Link to="/" className="block text-center text-sm text-dark-400 hover:text-white">Back to portfolio</Link>
          </form>
        </section>
      </main>
    );
  }

  const nav = [
    { id: 'projects' as const, label: 'Projects', icon: FolderOpen },
    { id: 'experience' as const, label: 'Experience & certificates', icon: Briefcase },
    { id: 'skills' as const, label: 'Skills', icon: Award },
    { id: 'settings' as const, label: 'Site settings', icon: Settings },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-dark-950 text-white">
      <header className="border-b border-dark-800 bg-dark-900/95 px-4 py-4 backdrop-blur md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-300">Samuel.dev</p><h1 className="font-display text-xl font-bold">Content Studio</h1></div>
          <div className="flex shrink-0 items-center gap-2">
            <Link to="/" className="secondary-button">View site</Link>
            <button onClick={signOut} className="secondary-button"><LogOut className="h-4 w-4" /><span className="hidden sm:inline">Logout</span></button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
        <nav className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" aria-label="Admin sections">
          {nav.map((item) => (
            <button key={item.id} onClick={() => setTab(item.id)} className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${tab === item.id ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' : 'bg-dark-900 text-dark-300 hover:bg-dark-800 hover:text-white'}`}>
              <item.icon className="h-4 w-4" />{item.label}
            </button>
          ))}
        </nav>

        <section className="min-w-0 space-y-5">
          {notice && <p className="flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-100"><Check className="h-4 w-4" />{notice}</p>}
          {saveError && <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">{saveError}</p>}

          {tab === 'projects' && (
            <>
              <Panel title={projectId ? 'Edit project' : 'Add a project'} description="Add a website, data analysis, or graphic-design project. Attach supporting documents, ZIP files, or images.">
                <form onSubmit={submitProject} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Project title"><input className="input" value={projectForm.title} onChange={(event) => setProjectForm({ ...projectForm, title: event.target.value })} required /></Field>
                    <Field label="Category"><select className="input" value={projectForm.category} onChange={(event) => setProjectForm({ ...projectForm, category: event.target.value as Project['category'] })}><option value="web">Web development</option><option value="data">Data analysis</option><option value="graphic">Graphic design</option></select></Field>
                  </div>
                  <Field label="Main image URL"><input className="input" value={projectForm.image} onChange={(event) => setProjectForm({ ...projectForm, image: event.target.value })} placeholder="https://..." required /></Field>
                  <Field label="Project or live website link"><input className="input" value={projectForm.link || ''} onChange={(event) => setProjectForm({ ...projectForm, link: event.target.value })} placeholder="https://..." /></Field>
                  <Field label="Description"><textarea className="input min-h-28" value={projectForm.description} onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })} required /></Field>
                  <TagEditor tags={projectForm.tags} tagText={tagText} setTagText={setTagText} onAdd={addTag} onRemove={(tag) => setProjectForm({ ...projectForm, tags: projectForm.tags.filter((item) => item !== tag) })} />
                  <AttachmentUploader attachments={projectForm.attachments || []} onChange={(attachments) => setProjectForm({ ...projectForm, attachments })} />
                  <label className="flex items-center gap-2 text-sm text-dark-300"><input type="checkbox" checked={projectForm.featured} onChange={(event) => setProjectForm({ ...projectForm, featured: event.target.checked })} />Feature this project</label>
                  <div className="flex flex-wrap gap-3"><button className="primary-button" type="submit"><Save className="h-4 w-4" />{projectId ? 'Save project' : 'Add project'}</button>{projectId && <button className="secondary-button" type="button" onClick={resetProject}><X className="h-4 w-4" />Cancel</button>}</div>
                </form>
              </Panel>
              <ListPanel title="Published projects">
                {projects.map((project) => <ContentRow key={project.id} title={project.title} meta={project.category} onEdit={() => editProject(project)} onDelete={() => { if (window.confirm('Delete this project?')) void save({ projects: projects.filter((item) => item.id !== project.id) }, 'Project deleted.'); }} />)}
              </ListPanel>
            </>
          )}

          {tab === 'experience' && (
            <>
              <Panel title={experienceId ? 'Edit entry' : 'Add experience or certification'} description="Use “Certification” for credentials. Add its certificate PDF, image, or ZIP file directly to the entry.">
                <form onSubmit={submitExperience} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Title"><input className="input" value={experienceForm.title} onChange={(event) => setExperienceForm({ ...experienceForm, title: event.target.value })} required /></Field>
                    <Field label="Entry type"><select className="input" value={experienceForm.type} onChange={(event) => setExperienceForm({ ...experienceForm, type: event.target.value as Experience['type'] })}><option value="work">Work experience</option><option value="education">Education</option><option value="certification">Certification</option></select></Field>
                    <Field label="Company or institution"><input className="input" value={experienceForm.company} onChange={(event) => setExperienceForm({ ...experienceForm, company: event.target.value })} required /></Field>
                    <Field label="Period"><input className="input" value={experienceForm.period} onChange={(event) => setExperienceForm({ ...experienceForm, period: event.target.value })} placeholder="2026 – Present" required /></Field>
                  </div>
                  <Field label="Location"><input className="input" value={experienceForm.location} onChange={(event) => setExperienceForm({ ...experienceForm, location: event.target.value })} /></Field>
                  <Field label="Description"><textarea className="input min-h-28" value={experienceForm.description} onChange={(event) => setExperienceForm({ ...experienceForm, description: event.target.value })} required /></Field>
                  <AttachmentUploader attachments={experienceForm.attachments || []} onChange={(attachments: PortfolioAttachment[]) => setExperienceForm({ ...experienceForm, attachments })} />
                  <div className="flex flex-wrap gap-3"><button className="primary-button" type="submit"><Save className="h-4 w-4" />{experienceId ? 'Save entry' : 'Add entry'}</button>{experienceId && <button className="secondary-button" type="button" onClick={resetExperience}><X className="h-4 w-4" />Cancel</button>}</div>
                </form>
              </Panel>
              <ListPanel title="Experience, education, and certifications">
                {experiences.map((experience) => <ContentRow key={experience.id} title={experience.title} meta={experience.type} onEdit={() => editExperience(experience)} onDelete={() => { if (window.confirm('Delete this entry?')) void save({ experiences: experiences.filter((item) => item.id !== experience.id) }, 'Entry deleted.'); }} />)}
              </ListPanel>
            </>
          )}

          {tab === 'skills' && (
            <>
              <Panel title={skillIndex === null ? 'Add a skill' : 'Edit skill'} description="Organize your skills under development, design, data, or tools.">
                <form onSubmit={submitSkill} className="grid gap-4 md:grid-cols-3">
                  <Field label="Skill name"><input className="input" value={skillForm.name} onChange={(event) => setSkillForm({ ...skillForm, name: event.target.value })} required /></Field>
                  <Field label="Category"><select className="input" value={skillForm.category} onChange={(event) => setSkillForm({ ...skillForm, category: event.target.value as Skill['category'] })}><option value="development">Development</option><option value="design">Design</option><option value="data">Data</option><option value="tools">Tools</option></select></Field>
                  <Field label={`Level: ${skillForm.level}%`}><input className="mt-3 w-full accent-primary-500" type="range" min="0" max="100" value={skillForm.level} onChange={(event) => setSkillForm({ ...skillForm, level: Number(event.target.value) })} /></Field>
                  <div className="md:col-span-3 flex flex-wrap gap-3"><button className="primary-button" type="submit"><Plus className="h-4 w-4" />{skillIndex === null ? 'Add skill' : 'Save skill'}</button>{skillIndex !== null && <button className="secondary-button" type="button" onClick={resetSkill}><X className="h-4 w-4" />Cancel</button>}</div>
                </form>
              </Panel>
              <ListPanel title="Current skills">
                {skills.map((skill, index) => <ContentRow key={`${skill.name}-${index}`} title={skill.name} meta={`${skill.category} · ${skill.level}%`} onEdit={() => { setSkillForm(skill); setSkillIndex(index); }} onDelete={() => { if (window.confirm('Delete this skill?')) void save({ skills: skills.filter((_, itemIndex) => itemIndex !== index) }, 'Skill deleted.'); }} />)}
              </ListPanel>
            </>
          )}

          {tab === 'settings' && (
            <Panel title="Site settings" description="Update the main introduction and contact information shown on the public portfolio.">
              <form onSubmit={(event) => { event.preventDefault(); void save({ settings: settingsForm }, 'Site settings saved.'); }} className="space-y-4">
                <Field label="Hero title"><input className="input" value={settingsForm.heroTitle} onChange={(event) => setSettingsForm({ ...settingsForm, heroTitle: event.target.value })} /></Field>
                <Field label="Hero subtitle"><input className="input" value={settingsForm.heroSubtitle} onChange={(event) => setSettingsForm({ ...settingsForm, heroSubtitle: event.target.value })} /></Field>
                <Field label="About text"><textarea className="input min-h-36" value={settingsForm.aboutText} onChange={(event) => setSettingsForm({ ...settingsForm, aboutText: event.target.value })} /></Field>
                <div className="grid gap-4 md:grid-cols-2"><Field label="Email"><input className="input" value={settingsForm.email} onChange={(event) => setSettingsForm({ ...settingsForm, email: event.target.value })} /></Field><Field label="Phone"><input className="input" value={settingsForm.phone} onChange={(event) => setSettingsForm({ ...settingsForm, phone: event.target.value })} /></Field></div>
                <button className="primary-button" type="submit"><Save className="h-4 w-4" />Save settings</button>
              </form>
            </Panel>
          )}
        </section>
      </div>
    </main>
  );
}

function Panel({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <section className="min-w-0 rounded-2xl border border-dark-800 bg-dark-900/70 p-4 shadow-xl shadow-black/10 sm:p-6"><div className="mb-5"><h2 className="font-display text-xl font-bold">{title}</h2><p className="mt-1 text-sm text-dark-400">{description}</p></div>{children}</section>;
}

function ListPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="min-w-0 rounded-2xl border border-dark-800 bg-dark-900/70 p-4 sm:p-6"><h2 className="mb-4 font-display text-xl font-bold">{title}</h2><div className="space-y-2">{children}</div></section>;
}

function ContentRow({ title, meta, onEdit, onDelete }: { title: string; meta: string; onEdit: () => void; onDelete: () => void }) {
  return <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-dark-800 bg-dark-950/40 p-3 sm:flex-row sm:items-center"><div className="min-w-0 flex-1"><h3 className="truncate font-medium text-white">{title}</h3><p className="truncate text-xs capitalize text-dark-400">{meta}</p></div><div className="flex shrink-0 gap-2"><button className="secondary-button" onClick={onEdit}><Pencil className="h-4 w-4" />Edit</button><button className="secondary-button text-red-200 hover:bg-red-500/10" onClick={onDelete}><Trash2 className="h-4 w-4" />Delete</button></div></article>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block min-w-0 text-sm font-medium text-dark-300">{label}{children}</label>;
}

function TagEditor({ tags, tagText, setTagText, onAdd, onRemove }: { tags: string[]; tagText: string; setTagText: (value: string) => void; onAdd: () => void; onRemove: (tag: string) => void }) {
  return <section><p className="mb-2 text-sm font-medium text-dark-300">Tags</p><div className="flex flex-col gap-2 sm:flex-row"><input className="input min-w-0 flex-1" value={tagText} onChange={(event) => setTagText(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); onAdd(); } }} placeholder="React, WordPress, SPSS…" /><button className="secondary-button" type="button" onClick={onAdd}>Add tag</button></div><div className="mt-3 flex flex-wrap gap-2">{tags.map((tag) => <button key={tag} type="button" onClick={() => onRemove(tag)} className="rounded-full bg-primary-500/15 px-3 py-1 text-xs text-primary-200">{tag} ×</button>)}</div></section>;
}
