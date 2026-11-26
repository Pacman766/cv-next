import { Fragment, type ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { common, contacts, variants } from '@/data/cv-variants';

type Params = { params: Promise<{ variant: string }> };

export function generateStaticParams() {
  return Object.keys(variants).map((variant) => ({ variant }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const v = variants[(await params).variant];
  return { title: v?.docTitle };
}

// Supports **bold** only; content is static.
function md(s: string): ReactNode {
  return s.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

export default async function CvPage({ params }: Params) {
  const v = variants[(await params).variant];
  if (!v) notFound();
  const c = common[v.lang];
  const L = c.labels;

  const head = (slim: boolean) => (
    <header className={`r-head${slim ? ' r-head-slim' : ''}`}>
      <div>
        <h1>{c.name}</h1>
        <div className="r-tag">{md(v.tagline)}</div>
      </div>
      <div className="r-head-right">
        <span>{c.location}</span>
        <span>{c.workFormat}</span>
      </div>
    </header>
  );

  const foot = (n: number) => (
    <div className="r-foot">
      <span>{c.name}</span>
      <span>{`${L.page} ${n} ${L.of} 2`}</span>
    </div>
  );

  const logistics = (
    <section>
      <h2 className="r-h2">{L.logistics}</h2>
      <div className="r-role-head">
        <span className="r-role-title">{c.logistics.role}</span>
        <span className="r-when">{c.logistics.when}</span>
      </div>
      <div className="r-sub">{c.logistics.companies}</div>
      <ul className="r-bullets">
        {c.logistics.bullets.map((b, i) => <li key={i}>{md(b)}</li>)}
      </ul>
    </section>
  );

  const contactRows: [string, string, string][] = [
    ['Email', contacts.email, `mailto:${contacts.email}`],
    [L.phone, contacts.phone, `tel:${contacts.phone.replace(/\s/g, '')}`],
    ['Telegram', `@${contacts.telegram}`, `https://t.me/${contacts.telegram}`],
    ['GitHub', `github.com/${contacts.github}`, `https://github.com/${contacts.github}`],
    ['LinkedIn', `in/${contacts.linkedin}`, `https://www.linkedin.com/in/${contacts.linkedin}/`],
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="r-wrap" lang={v.lang}>
        <article className="r-page">
          {head(false)}
          <div className="r-grid">
            <aside>
              <section>
                <h2 className="r-h2">{L.contacts}</h2>
                <ul className="r-contacts">
                  {contactRows.map(([label, text, href]) => (
                    <li key={label}>
                      <span className="r-label">{label}</span>
                      <a href={href}>{text}</a>
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="r-h2">{L.skills}</h2>
                {c.skills.map((g) => (
                  <div key={g.title} className="r-skill">
                    <h3>{g.title}</h3>
                    <p>{g.items.join(', ')}</p>
                  </div>
                ))}
              </section>
              <section>
                <h2 className="r-h2">{L.languages}</h2>
                {c.languages.map((l) => (
                  <div key={l.name} className="r-lang">
                    <strong>{l.name}</strong> · {l.level}
                  </div>
                ))}
              </section>
              <section>
                <h2 className="r-h2">{L.education}</h2>
                {c.education.map((e) => (
                  <div key={e.name} className="r-item">
                    <strong>{e.name}</strong>
                    <span>{e.degree}</span>
                    <span className="r-when">{e.when}</span>
                  </div>
                ))}
              </section>
            </aside>

            <main>
              <section>
                <h2 className="r-h2">{L.summary}</h2>
                <p className="r-summary">{md(v.summary)}</p>
              </section>
              {v.logisticsFirst && logistics}
              <section>
                <h2 className="r-h2">{L.experience}</h2>
                <div className="r-org">{c.job.org}</div>
                {c.job.roles.map((r) => (
                  <div key={r.title} className="r-role-head">
                    <span className="r-role-title">{r.title}</span>
                    <span className="r-when">{r.when}</span>
                  </div>
                ))}
                <p className="r-sub">{c.job.context}</p>
                <ul className="r-bullets">
                  {c.job.bullets.map((b, i) => <li key={i}>{md(b)}</li>)}
                </ul>
              </section>
            </main>
          </div>
          {foot(1)}
        </article>

        <article className="r-page">
          {head(true)}
          <section>
            <h2 className="r-h2">{L.projects}</h2>
            <p className="r-sub">{c.projectsNote}</p>
            {c.projects.map((p) => (
              <div key={p.title} className="r-project">
                <div className="r-role-title">{p.title}</div>
                <div className="r-links">
                  {p.links.map((l) => <a key={l} href={`https://${l}`}>{l}</a>)}
                </div>
                <p>{p.desc}</p>
                <div className="r-chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
          </section>
          {!v.logisticsFirst && logistics}
          <section>
            <h2 className="r-h2">{L.earlier}</h2>
            {c.earlier.map((line) => <p key={line} className="r-sub">{line}</p>)}
          </section>
          {foot(2)}
        </article>
      </div>
    </>
  );
}

const styles = `
:root {
  --ink: #18120c; --ink-2: #3a3530; --ink-3: #6e665d; --line: #d8d2c5;
  --accent: oklch(0.55 0.12 60);
  --display: var(--font-bricolage), var(--font-inter), sans-serif;
  --sans: var(--font-inter), -apple-system, "Segoe UI", sans-serif;
  --mono: var(--font-jetbrains), ui-monospace, monospace;
}
body { background: #e8e4dc !important; }
.r-wrap { padding: 24px 0; display: flex; flex-direction: column; align-items: center; gap: 24px; }
.r-page {
  width: 210mm; height: 297mm; box-sizing: border-box; overflow: hidden;
  display: flex; flex-direction: column; gap: 0;
  padding: 11mm 14mm 10mm; background: #fff; color: var(--ink);
  font-family: var(--sans); font-size: 9.5pt; line-height: 1.45;
  box-shadow: 0 12px 40px -8px rgba(0,0,0,.15);
}
.r-page section { margin-bottom: 11px; }
.r-head {
  display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 24px;
  padding-bottom: 10px; margin-bottom: 13px; border-bottom: 1.5px solid var(--ink);
}
.r-head h1 { font-family: var(--display); font-weight: 700; font-size: 28pt; letter-spacing: -0.03em; line-height: 1; }
.r-head-slim h1 { font-size: 20pt; }
.r-tag { margin-top: 7px; font-size: 10.5pt; color: var(--ink-2); }
.r-tag strong { color: var(--accent); font-weight: 600; }
.r-head-right { display: flex; flex-direction: column; text-align: right; font-family: var(--mono); font-size: 8pt; color: var(--ink-3); line-height: 1.6; }
.r-grid { display: grid; grid-template-columns: 1fr 2.2fr; gap: 9mm; }
.r-h2 {
  font-family: var(--mono); font-size: 8pt; font-weight: 500; letter-spacing: .14em; text-transform: uppercase;
  color: var(--accent); margin-bottom: 7px; padding-bottom: 3px; border-bottom: 1px solid var(--line);
}
.r-contacts { list-style: none; }
.r-contacts li { margin-bottom: 5px; font-size: 9pt; word-break: break-word; }
.r-contacts a { display: block; color: var(--ink); font-weight: 500; text-decoration: none; }
.r-label { display: block; font-family: var(--mono); font-size: 7pt; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3); }
.r-skill { margin-bottom: 8px; }
.r-skill h3 { font-size: 9pt; font-weight: 600; margin-bottom: 2px; }
.r-skill p { font-size: 8.5pt; color: var(--ink-2); line-height: 1.4; }
.r-item { display: flex; flex-direction: column; margin-bottom: 6px; font-size: 9pt; }
.r-item span { color: var(--ink-2); font-size: 8.5pt; }
.r-lang { font-size: 8.5pt; color: var(--ink-2); margin-bottom: 3px; }
.r-lang strong { color: var(--ink); font-size: 9pt; }
.r-when { font-family: var(--mono); font-size: 7.5pt !important; color: var(--ink-3) !important; letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; }
.r-summary { font-size: 9.5pt; color: var(--ink-2); line-height: 1.5; }
.r-summary strong, .r-bullets strong { color: var(--ink); font-weight: 600; }
.r-org { font-size: 10.5pt; font-weight: 600; margin-bottom: 3px; }
.r-role-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.r-role-title { font-weight: 600; font-size: 10pt; }
.r-sub { font-size: 9pt; color: var(--ink-3); margin: 3px 0 5px; }
.r-bullets { list-style: none; }
.r-bullets li { position: relative; padding-left: 12px; color: var(--ink-2); margin-bottom: 4px; line-height: 1.45; }
.r-bullets li::before { content: ""; position: absolute; left: 0; top: 7.5px; width: 6px; height: 1px; background: var(--ink-3); }
.r-project { margin-bottom: 12px; padding-left: 8px; border-left: 1px solid var(--line); }
.r-project p { color: var(--ink-2); margin: 3px 0 5px; }
.r-links { display: flex; flex-wrap: wrap; gap: 2px 14px; margin-top: 1px; font-family: var(--mono); font-size: 7.5pt; }
.r-links a { color: var(--ink-3); text-decoration: none; }
.r-chips { display: flex; flex-wrap: wrap; gap: 4px; }
.r-chips span { font-family: var(--mono); font-size: 7.5pt; padding: 1px 6px; border: 1px solid var(--line); border-radius: 4px; color: var(--ink-2); }
.r-foot {
  margin-top: auto; padding-top: 8px; border-top: 1px solid var(--line); display: flex; justify-content: space-between;
  font-family: var(--mono); font-size: 7.5pt; color: var(--ink-3); letter-spacing: .06em; text-transform: uppercase;
}
@page { size: A4; margin: 0; }
@media print {
  body { background: #fff !important; }
  .r-wrap { padding: 0; gap: 0; display: block; }
  .r-page { box-shadow: none; break-after: page; }
  .r-page:last-child { break-after: auto; }
}
`;
