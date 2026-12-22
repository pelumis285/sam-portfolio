import { useEffect } from 'react';
import { qaCases, type QACase } from '../data/qaCases';

const base = 'https://github.com/pelumis285/';
const link = 'rounded-md text-primary-300 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-300';

function downloadNotes(item: QACase) {
  const repo = base + item.repo;
  const text = [`# ${item.title}: Manual QA notes`, '', '## Self-directed test brief', item.objective, item.boundaries, '', '## Planned checks', ...item.checks.map(([action, expected], i) => `${i + 1}. ${action}. Expected: ${expected}.`), '', '## QA report', item.status ?? 'Manual execution results are not yet documented.', item.evidence ?? '', '', `Source: ${repo}`, ...(item.baseline ? [`Source baseline: ${repo}/commit/${item.baseline}`] : []), ...(item.reportUrl ? [`Related QA work: ${item.reportUrl}`] : []), ''].join('\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${item.id}-qa-notes.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CaseStudy({ item }: { item: QACase }) {
  return (
    <article id={`qa-${item.id}`} aria-labelledby={`qa-title-${item.id}`} className="glass-card scroll-mt-24 rounded-2xl p-5 sm:p-7">
      <h3 id={`qa-title-${item.id}`} className="font-display text-2xl font-bold">{item.title}</h3>
      <h4 className="mt-4 font-semibold text-primary-200">Self-directed test brief</h4>
      <p className="mt-1 text-dark-200">{item.objective}</p>
      <p className="mt-2 text-sm text-dark-300">{item.boundaries}</p>
      <h4 className="mt-4 font-semibold text-primary-200">Planned checks</h4>
      <ol className="mt-1 list-decimal space-y-2 pl-5 text-sm text-dark-200">
        {item.checks.map(([action, expected]) => <li key={action}>{action}. <span className="font-medium text-white">Expected:</span> {expected}.</li>)}
      </ol>
      <h4 className="mt-4 font-semibold text-primary-200">QA report</h4>
      <p className="mt-1 text-dark-200">{item.status ?? 'Manual execution results are not yet documented.'}</p>
      {item.evidence && <p className="mt-1 text-sm text-dark-300">{item.evidence}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
        <a className={link} href={base + item.repo}>GitHub source<span className="sr-only"> for {item.title}</span></a>
        {item.baseline && <a className={link} href={`${base}${item.repo}/commit/${item.baseline}`}>Source baseline<span className="sr-only"> for {item.title}</span></a>}
        {item.reportUrl && <a className={link} href={item.reportUrl}>Related QA work<span className="sr-only"> for {item.title}</span></a>}
        <button type="button" className={link} onClick={() => downloadNotes(item)}>Download notes<span className="sr-only"> for {item.title}</span></button>
      </div>
    </article>
  );
}

export default function QACaseStudies() {
  useEffect(() => {
    let frame = 0;
    function scrollToCase() {
      const id = window.location.hash.slice(1);
      if (id !== 'qa' && !id.startsWith('qa-')) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        const parent = target?.closest('details');
        if (parent) parent.open = true;
        target?.scrollIntoView();
      });
    }
    scrollToCase();
    window.addEventListener('hashchange', scrollToCase);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('hashchange', scrollToCase); };
  }, []);

  return (
    <section id="qa" aria-labelledby="qa-heading" className="scroll-mt-20 bg-dark-900 px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-sm font-semibold tracking-wide text-primary-300">SOFTWARE QUALITY ASSURANCE</p>
        <h2 id="qa-heading" className="font-display text-3xl font-bold sm:text-4xl">QA Case Studies</h2>
        <p className="mt-4 max-w-3xl text-dark-200">Self-directed test briefs from my web and app projects. Planned checks, source evidence, and documented results are reported separately.</p>
        <article id="qa-wordpress" aria-labelledby="qa-title-wordpress" className="glass-card mt-6 scroll-mt-24 rounded-2xl p-5 sm:p-7">
          <p className="text-sm font-semibold text-primary-300">EXECUTED MANUAL TEST REPORT</p>
          <h3 id="qa-title-wordpress" className="mt-2 font-display text-2xl font-bold">WordPress Form Testing</h3>
          <p className="mt-2 text-dark-200">12 checks: 5 passed and 7 failed. The report records expected and observed behavior after saving, along with fix priorities.</p>
          <p className="mt-4"><a className={link} href="/wordpress-qa.html">Read the WordPress form testing report</a></p>
        </article>
        <ul aria-label="Jump to a featured case study" className="my-6 flex flex-wrap gap-x-5 gap-y-3">
          {qaCases.filter(item => item.featured).map(item => <li key={item.id}><a className={link} href={`#qa-${item.id}`}>{item.title}</a></li>)}
        </ul>
        <div className="grid gap-5 lg:grid-cols-2">
          {qaCases.filter(item => item.featured).map(item => <CaseStudy key={item.id} item={item} />)}
        </div>
        <details className="mt-8 rounded-2xl border border-white/15 p-4 sm:p-6">
          <summary className="cursor-pointer font-semibold text-primary-200">More project test briefs</summary>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {qaCases.filter(item => !item.featured).map(item => <CaseStudy key={item.id} item={item} />)}
          </div>
        </details>
      </div>
    </section>
  );
}
