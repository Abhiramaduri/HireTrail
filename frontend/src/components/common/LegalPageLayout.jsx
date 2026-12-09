import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, FileText, Scale, ShieldCheck } from 'lucide-react';

const LEGAL_TABS = [
  { to: '/privacy-policy', label: 'Privacy Policy', icon: FileText },
  { to: '/terms-of-service', label: 'Terms of Service', icon: Scale },
  { to: '/security-standards', label: 'Security Standards', icon: ShieldCheck },
];

export const LegalPageLayout = ({
  badge,
  title,
  subtitle,
  lastUpdated,
  sections = [],
  icon: HeaderIcon = ShieldCheck,
  footerNote,
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-sand-canvas py-10 sm:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back link & Top Document Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-wine-deep transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <nav aria-label="Legal documents" className="flex flex-wrap items-center gap-2">
            {LEGAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isActive
                      ? 'bg-brand-azure text-white border-brand-azure shadow-wine-sm'
                      : 'bg-white text-ink-muted border-sand-border hover:border-brand-azure hover:text-wine-deep'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Hero Banner */}
        <header className="wine-gradient-bg rounded-3xl p-7 sm:p-10 text-white shadow-wine-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-80 h-80 bg-brand-azure/25 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-brand-azure/25 border border-brand-azure/40 px-3 py-1 rounded-full">
              <HeaderIcon className="w-3.5 h-3.5 text-brand-azure" />
              {badge}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {title}
            </h1>
            <p className="text-sm text-white/80 leading-relaxed">{subtitle}</p>
            {lastUpdated && (
              <p className="text-xs text-white/65 pt-1">
                Last updated: <span className="text-white font-semibold">{lastUpdated}</span>
              </p>
            )}
          </div>
        </header>

        {/* Main Two-Column Body: TOC + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          {/* Quick Section Navigation */}
          <aside className="lg:col-span-1 lg:sticky lg:top-24 bg-white border border-sand-border rounded-2xl p-5 shadow-wine-sm space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-wine-deep">
              On This Page
            </h2>
            <ul className="space-y-2 text-xs">
              {sections.map((sec, idx) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="flex items-start gap-2 text-ink-muted hover:text-wine-burgundy transition-colors leading-snug"
                  >
                    <span className="text-wine-burgundy font-bold">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{sec.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Document Sections */}
          <div className="lg:col-span-3 space-y-6">
            {sections.map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 bg-white border border-sand-border rounded-2xl p-6 sm:p-8 shadow-wine-sm space-y-4"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-sand-border/80">
                  <span className="w-8 h-8 rounded-lg bg-wine-tint text-brand-azureDark dark:text-[#279AF1] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-wine-deep">
                    {sec.title}
                  </h2>
                </div>

                {sec.summary && (
                  <p className="text-sm text-ink-charcoal leading-relaxed">{sec.summary}</p>
                )}

                {sec.paragraphs &&
                  sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm text-ink-muted leading-relaxed">
                      {p}
                    </p>
                  ))}

                {sec.points && sec.points.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {sec.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-ink-muted leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-azure mt-2 flex-shrink-0" />
                        <span>
                          {pt.label && (
                            <strong className="text-ink-charcoal font-semibold">
                              {pt.label}:{' '}
                            </strong>
                          )}
                          {pt.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.callout && (
                  <div className="mt-2 p-4 rounded-xl bg-wine-tint border border-brand-azure/25 text-xs text-ink-charcoal leading-relaxed">
                    {sec.callout}
                  </div>
                )}
              </section>
            ))}

            {footerNote && (
              <div className="bg-white border border-sand-border rounded-2xl p-6 text-xs text-ink-muted leading-relaxed">
                {footerNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPageLayout;
