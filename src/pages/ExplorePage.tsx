import React, { useState, useEffect, useMemo } from 'react';
import {
  Bookmark,
  ExternalLink,
  Heart,
  CheckCircle2,
  XCircle,
  Palette,
  Type,
  Youtube,
  PenTool,
  Image as ImageIcon,
  Shapes,
  BookOpen,
  Search,
  X,
} from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';
import {
  CRITIQUE_COMPARISONS,
  CritiqueComparison,
  INITIAL_COMMUNITY_NOTES,
  INSPIRATION_CASES,
  RESOURCES,
  RESOURCE_CATEGORIES,
  ResourceCategory,
  CommunityNote,
} from '../data/exploreData';

interface ExplorePageProps {
  lang: Lang;
  initialTab?: string;
  bookmarkedWorks: string[];
  onToggleBookmark: (id: string) => void;
}

const CritiqueSpecimenPreview: React.FC<{
  kind: CritiqueComparison['kind'];
  mode: 'flawed' | 'refined';
}> = ({ kind, mode }) => {
  if (kind === 'poster') {
    return mode === 'flawed' ? (
      <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-rose-500/30 bg-[#0F1E3A] p-3 text-center">
        <div className="mb-1 rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-bold text-black">
          NEW EVENT
        </div>
        <div className="text-lg font-medium text-white">Tech & Design Symposium</div>
        <div className="text-base text-sky-200">November 24, 2026</div>
        <div className="text-base text-slate-300">Main Campus Hall</div>
        <div className="mt-2 flex gap-2">
          <span className="rounded bg-blue-500 px-2 py-1 text-[10px] text-white">Join</span>
          <span className="rounded bg-yellow-400 px-2 py-1 text-[10px] text-black">Info</span>
        </div>
      </div>
    ) : (
      <div className="flex h-64 flex-col justify-between rounded-lg border border-emerald-500/30 bg-[#061229] p-7 text-left">
        <div>
          <div className="mb-2 font-mono-tabular text-[10px] tracking-widest text-sky-400 uppercase">
            NEURON STUDIO SYMPOSIUM
          </div>
          <div className="font-display text-2xl font-bold leading-tight text-white">
            Tech & Design
          </div>
        </div>
        <div className="flex items-end justify-between border-t border-slate-800 pt-3">
          <div className="text-[11px] text-slate-300">
            <div>Nov 24 · 14:00</div>
            <div className="text-slate-400">Main Campus Hall</div>
          </div>
          <span className="rounded-md bg-yellow-400 px-3 py-1.5 text-[11px] font-bold text-[#050D1E]">
            Reserve Seat
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'social') {
    return mode === 'flawed' ? (
      <div className="flex h-64 flex-col justify-between rounded-lg border border-rose-500/30 bg-gradient-to-br from-blue-600 to-indigo-700 p-3">
        <div className="text-base font-bold text-slate-200">DESIGN WORKSHOP TODAY</div>
        <p className="text-xs text-blue-200/70">
          Learn typography and grids across the full card edge without breathing room.
        </p>
        <div className="flex gap-1.5">
          <span className="rounded bg-yellow-400 px-2 py-1 text-[10px] font-bold text-black">Register</span>
          <span className="rounded bg-white px-2 py-1 text-[10px] font-bold text-black">Share</span>
          <span className="rounded bg-cyan-300 px-2 py-1 text-[10px] font-bold text-black">Save</span>
        </div>
      </div>
    ) : (
      <div className="grid h-64 grid-cols-12 overflow-hidden rounded-lg border border-emerald-500/30 bg-[#07132A]">
        <div className="col-span-7 flex flex-col justify-between p-6">
          <div>
            <div className="mb-2 font-mono-tabular text-[10px] text-sky-400">WORKSHOP 04</div>
            <div className="font-display text-xl font-bold leading-snug text-white">
              Grid & Type Clarity
            </div>
          </div>
          <span className="self-start rounded-md bg-yellow-400 px-3 py-1.5 text-[11px] font-bold text-[#050D1E]">
            Register Now
          </span>
        </div>
        <div className="col-span-5 flex items-center justify-center bg-[#0F2142]">
          <div className="h-16 w-16 rounded-full bg-blue-600 ring-8 ring-yellow-400/20" />
        </div>
      </div>
    );
  }

  if (kind === 'editorial') {
    return mode === 'flawed' ? (
      <div className="flex h-64 flex-col justify-center rounded-lg border border-rose-500/30 bg-[#0B1933] p-4">
        <div className="mb-2 flex gap-2">
          <span className="rounded-full border border-sky-400 px-2 py-0.5 text-[10px] text-sky-300">DESIGN</span>
          <span className="rounded-full border border-yellow-400 px-2 py-0.5 text-[10px] text-yellow-300">2026</span>
        </div>
        <div className="mb-2 text-sm font-bold tracking-[0.22em] text-white uppercase">
          EDITORIAL LAYOUT PRINCIPLES
        </div>
        <p className="text-xs leading-[1.15] text-slate-300">
          Dense lines placed tightly together with stretched all-caps tracking make readers lose their place when scanning across the paragraph column.
        </p>
      </div>
    ) : (
      <div className="flex h-64 flex-col justify-center rounded-lg border border-emerald-500/30 bg-[#0B1933] p-6">
        <div className="mb-2 text-[11px] text-slate-400">
          Editorial <span aria-hidden="true">·</span> 6 min read
        </div>
        <div className="font-display mb-2.5 text-xl font-bold leading-snug text-slate-50">
          Editorial Layout Principles
        </div>
        <p className="max-w-[44ch] text-xs leading-[1.65] text-slate-300">
          Title-case serif headings paired with relaxed line-height and clean unboxed metadata create effortless reading flow.
        </p>
      </div>
    );
  }

  return mode === 'flawed' ? (
    <div className="flex h-64 flex-col justify-between rounded-lg border border-rose-500/30 bg-[#0F2142] p-2">
      <div className="flex justify-between">
        <span className="bg-blue-600 px-1.5 py-0.5 text-xs font-bold text-white">LOGO</span>
        <span className="text-[10px] text-slate-300">+213 555 010</span>
      </div>
      <div className="text-center">
        <div className="specimen-script text-lg text-yellow-300">Amine Designer</div>
        <div className="text-[11px] text-slate-300">Visual Lead</div>
      </div>
      <div className="flex justify-between text-[10px] text-slate-300">
        <span>hello@studio.dz</span>
        <span>Algiers</span>
      </div>
    </div>
  ) : (
    <div className="flex h-64 items-center justify-between rounded-lg border border-emerald-500/30 bg-[#07132A] p-7">
      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-blue-600 font-display text-xl font-bold text-white">
        ND
      </div>
      <div className="text-right">
        <div className="text-base font-bold text-slate-50">Amine Designer</div>
        <div className="mb-3 text-xs text-sky-400">Visual Lead · NEURON</div>
        <div className="font-mono-tabular text-[11px] text-slate-300">
          <div>hello@studio.dz</div>
          <div>+213 555 010 · Algiers</div>
        </div>
      </div>
    </div>
  );
};

export const ExplorePage: React.FC<ExplorePageProps> = ({
  lang,
  initialTab,
  bookmarkedWorks,
  onToggleBookmark,
}) => {
  const [activeTab, setActiveTab] = useState<
    'inspiration' | 'critique' | 'resources' | 'community'
  >('inspiration');
  const [disciplineFilter, setDisciplineFilter] = useState<string>('All');
  const [resourceCategory, setResourceCategory] = useState<'All' | ResourceCategory>('All');
  const [resourceSearch, setResourceSearch] = useState<string>('');
  const [critiqueViews, setCritiqueViews] = useState<Record<string, 'both' | 'flawed' | 'refined'>>({});

  const [communityNotes, setCommunityNotes] = useState<CommunityNote[]>(INITIAL_COMMUNITY_NOTES);
  const [newAuthor, setNewAuthor] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newNoteText, setNewNoteText] = useState('');

  useEffect(() => {
    if (
      initialTab === 'inspiration' ||
      initialTab === 'critique' ||
      initialTab === 'resources' ||
      initialTab === 'community'
    ) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const disciplines = ['All', 'Poster', 'Editorial', 'Branding', 'Packaging', 'Typography', 'Social'];
  const filteredCases =
    disciplineFilter === 'All'
      ? INSPIRATION_CASES
      : INSPIRATION_CASES.filter((c) => c.discipline === disciplineFilter);

  const categoryIconMap: Record<ResourceCategory, React.ReactNode> = {
    Colors: <Palette className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
    Typography: <Type className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
    YouTube: <Youtube className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
    'Design Apps': <PenTool className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
    'Stock Photos': <ImageIcon className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
    'Icons & Stickers': <Shapes className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
    'Learning & UI': <BookOpen className="h-4 w-4 text-blue-700 dark:text-sky-400" />,
  };

  const normalizedResourceQuery = resourceSearch.trim().toLowerCase();

  const filteredResourceGroups = useMemo(() => {
    const activeMetaList =
      resourceCategory === 'All'
        ? RESOURCE_CATEGORIES
        : RESOURCE_CATEGORIES.filter((meta) => meta.id === resourceCategory);

    return activeMetaList
      .map((meta) => {
        const items = RESOURCES.filter((item) => {
          if (item.group !== meta.id) return false;
          if (!normalizedResourceQuery) return true;
          const haystack = `${item.title.en} ${item.title.ar} ${item.description.en} ${item.description.ar} ${item.attributionNote.en} ${item.attributionNote.ar} ${meta.label.en} ${meta.label.ar}`.toLowerCase();
          return haystack.includes(normalizedResourceQuery);
        });
        return { meta, items };
      })
      .filter((section) => section.items.length > 0);
  }, [resourceCategory, normalizedResourceQuery]);

  const totalVisibleResources = useMemo(
    () => filteredResourceGroups.reduce((sum, sec) => sum + sec.items.length, 0),
    [filteredResourceGroups]
  );

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newNoteText.trim()) return;
    const item: CommunityNote = {
      id: `comm-${Date.now()}`,
      author: newAuthor.trim(),
      role: { en: 'Studio Learner', ar: 'متعلم في الاستوديو' },
      topic: {
        en: newTopic.trim() || 'Design Observation',
        ar: newTopic.trim() || 'ملاحظة تصميمية',
      },
      note: { en: newNoteText.trim(), ar: newNoteText.trim() },
      likes: 1,
    };
    setCommunityNotes((prev) => [item, ...prev]);
    setNewAuthor('');
    setNewTopic('');
    setNewNoteText('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-sky-400">
            {tBi(UI_COPY.nav.explore, lang)}
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
            {activeTab === 'inspiration'
              ? tBi(UI_COPY.subnav.inspiration, lang)
              : activeTab === 'critique'
              ? tBi(UI_COPY.subnav.critique, lang)
              : activeTab === 'resources'
              ? tBi(UI_COPY.subnav.resources, lang)
              : tBi(UI_COPY.subnav.community, lang)}
          </h1>
        </div>

        <div className="flex max-w-full flex-wrap items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-[#0B1933] dark:shadow-none sm:flex-nowrap">
          {(
            [
              { id: 'inspiration', label: UI_COPY.subnav.inspiration },
              { id: 'critique', label: UI_COPY.subnav.critique },
              { id: 'resources', label: UI_COPY.subnav.resources },
              { id: 'community', label: UI_COPY.subnav.community },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {tBi(tab.label, lang)}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'inspiration' && (
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {disciplines.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDisciplineFilter(d)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  disciplineFilter === d
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((item) => {
              const saved = bookmarkedWorks.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/70 dark:shadow-none"
                >
                  <div className="aspect-[4/3] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#050D1E]">
                    <img
                      src={item.image}
                      alt={tBi(item.imageAlt, lang)}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-sky-400">{item.discipline}</span>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(item.id)}
                        aria-label={`Bookmark ${tBi(item.title, lang)}`}
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          saved ? 'text-amber-700 dark:text-yellow-400' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                        <span>{saved ? (lang === 'ar' ? 'محفوظ' : 'Saved') : (lang === 'ar' ? 'حفظ' : 'Save')}</span>
                      </button>
                    </div>
                    <h2 className="mb-1 text-base font-bold text-slate-900 dark:text-slate-50">
                      {tBi(item.title, lang)}
                    </h2>
                    <p className="mb-3 text-xs text-slate-600 dark:text-slate-400">
                      {tBi(item.designerFocus, lang)} · {item.fontPairing}
                    </p>
                    <div className="mb-3 flex items-center gap-1.5">
                      {item.palette.map((hex) => (
                        <span
                          key={hex}
                          className="h-4 w-8 rounded-sm border border-slate-300 dark:border-white/15"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                    <p className="mt-auto border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                      {tBi(item.takeaway, lang)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'critique' && (
        <div className="flex flex-col gap-8">
          {CRITIQUE_COMPARISONS.map((comp) => {
            const viewMode = critiqueViews[comp.id] || 'both';
            return (
              <section
                key={comp.id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/65 dark:shadow-none sm:p-8"
              >
                <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-end">
                  <div>
                    <p className="mb-1 text-xs font-semibold text-blue-700 dark:text-sky-400">
                      {tBi(comp.category, lang)}
                    </p>
                    <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                      {tBi(comp.title, lang)}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tBi(comp.summary, lang)}</p>
                  </div>

                  <div className="flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#050D1E]">
                    {(['both', 'flawed', 'refined'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setCritiqueViews((prev) => ({ ...prev, [comp.id]: m }))
                        }
                        className={`rounded px-3 py-1.5 text-xs font-semibold capitalize ${
                          viewMode === m ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {m === 'both'
                          ? lang === 'ar'
                            ? 'مقارنة'
                            : 'Side-by-Side'
                          : m === 'flawed'
                          ? lang === 'ar'
                            ? 'قبل'
                            : 'Before'
                          : lang === 'ar'
                          ? 'بعد'
                          : 'After'}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    viewMode === 'both' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-2xl'
                  }`}
                >
                  {(viewMode === 'both' || viewMode === 'flawed') && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                        <XCircle className="h-4 w-4" />
                        <span>{lang === 'ar' ? 'قبل التحسين (مشاكل شائعة)' : 'Before (Flawed Hierarchy)'}</span>
                      </div>
                      <CritiqueSpecimenPreview kind={comp.kind} mode="flawed" />
                      <ul className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-300">
                        {comp.flawedPoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono-tabular text-rose-600 dark:text-rose-400">0{i + 1}.</span>
                            <span>{tBi(pt, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(viewMode === 'both' || viewMode === 'refined') && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>{lang === 'ar' ? 'بعد التحسين (تطبيق استوديو)' : 'After (Studio Refined)'}</span>
                      </div>
                      <CritiqueSpecimenPreview kind={comp.kind} mode="refined" />
                      <ul className="flex flex-col gap-2 text-xs text-slate-600 dark:text-slate-300">
                        {comp.refinedPoints.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono-tabular text-emerald-600 dark:text-emerald-400">0{i + 1}.</span>
                            <span>{tBi(pt, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {activeTab === 'resources' && (
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800/90 dark:bg-[#07132A]/85 dark:shadow-none sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {lang === 'ar'
                    ? 'مكتبة أدوات ومصادر تعليمية مصنفة بعناية للألوان، الخطوط، القنوات التعليمية، برامج التصميم، الصور، والأيقونات.'
                    : 'Curated, organized design tools and study references across color systems, typography, YouTube channels, software, stock photography, and vector icons.'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 rtl:right-3 rtl:left-auto" />
                  <input
                    type="search"
                    value={resourceSearch}
                    onChange={(e) => setResourceSearch(e.target.value)}
                    aria-label={lang === 'ar' ? 'ابحث في المصادر' : 'Search resources'}
                    placeholder={lang === 'ar' ? 'ابحث عن أداة أو قناة أو موقع...' : 'Search tools, fonts, channels...'}
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700/80 dark:bg-[#050D1E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 rtl:pr-9 rtl:pl-8"
                  />
                  {resourceSearch && (
                    <button
                      type="button"
                      onClick={() => setResourceSearch('')}
                      aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-800 dark:hover:text-white rtl:right-auto rtl:left-2.5"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                  {totalVisibleResources} {lang === 'ar' ? 'مصدر' : 'items'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => setResourceCategory('All')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  resourceCategory === 'All'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                <span>{lang === 'ar' ? 'الكل' : 'All'}</span>
                <span className="font-mono-tabular opacity-75">{RESOURCES.length}</span>
              </button>
              {RESOURCE_CATEGORIES.map((cat) => {
                const count = RESOURCES.filter((r) => r.group === cat.id).length;
                const active = resourceCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setResourceCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:text-slate-950 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                    }`}
                  >
                    <span>{tBi(cat.label, lang)}</span>
                    <span className="font-mono-tabular opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredResourceGroups.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0B1933]/55">
              <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'ar' ? 'لا توجد مصادر مطابقة لبحثك.' : 'No resources matched your filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setResourceCategory('All');
                  setResourceSearch('');
                }}
                className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-blue-700 hover:text-blue-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-sky-300 dark:hover:text-white"
              >
                {lang === 'ar' ? 'عرض جميع المصادر' : 'Reset filters'}
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {filteredResourceGroups.map(({ meta, items }) => (
                <section
                  key={meta.id}
                  aria-labelledby={`res-cat-${meta.id}`}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800/80 sm:flex-row sm:items-end">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-1 shrink-0">{categoryIconMap[meta.id]}</span>
                      <div>
                        <h2
                          id={`res-cat-${meta.id}`}
                          className="font-display text-xl font-bold text-slate-900 dark:text-slate-50"
                        >
                          {tBi(meta.label, lang)}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {tBi(meta.summary, lang)}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-blue-700 dark:text-sky-400 whitespace-nowrap shrink-0">
                      {items.length} {lang === 'ar' ? 'روابط' : 'links'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {items.map((res) => (
                      <article
                        key={res.id}
                        className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-blue-500/50 hover:bg-slate-50/70 dark:border-slate-800/90 dark:bg-[#0B1933]/65 dark:shadow-none dark:hover:border-slate-700 dark:hover:bg-[#0D1E3D]"
                      >
                        <div className="mb-2 text-[11px] font-semibold text-blue-700 dark:text-sky-400">
                          {tBi(meta.label, lang)}
                        </div>
                        <h3 className="mb-2 text-[15px] font-bold leading-snug text-slate-900 dark:text-slate-50">
                          {tBi(res.title, lang)}
                        </h3>
                        <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {tBi(res.description, lang)}
                        </p>
                        <p className="mb-4 text-[11px] text-slate-500 dark:text-slate-400">
                          {tBi(res.attributionNote, lang)}
                        </p>
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-600 dark:text-yellow-400 dark:hover:text-yellow-300"
                        >
                          <span>{lang === 'ar' ? 'فتح المصدر' : 'Visit Resource'}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'community' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            {communityNotes.map((note) => (
              <article
                key={note.id}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/70 dark:shadow-none"
              >
                <div className="mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-slate-100">{note.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{tBi(note.role, lang)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setCommunityNotes((prev) =>
                        prev.map((n) =>
                          n.id === note.id ? { ...n, likes: n.likes + 1 } : n
                        )
                      )
                    }
                    className="inline-flex items-center gap-1 font-mono-tabular text-xs font-semibold text-amber-700 hover:text-amber-600 dark:text-yellow-400 dark:hover:text-yellow-300"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>{note.likes}</span>
                  </button>
                </div>
                <h3 className="mb-1.5 text-sm font-bold text-blue-700 dark:text-sky-400">
                  {tBi(note.topic, lang)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tBi(note.note, lang)}
                </p>
              </article>
            ))}
          </div>

          <form
            onSubmit={handleAddNote}
            className="flex flex-col gap-4 self-start rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0B1933]/85 dark:shadow-none lg:col-span-5"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
              {lang === 'ar' ? 'شارك ملاحظتك التصميمية' : 'Share a Studio Reflection'}
            </h2>
            <div>
              <label htmlFor="comm-author" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'الاسم' : 'Your Name'}
              </label>
              <input
                id="comm-author"
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="comm-topic" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'الموضوع' : 'Design Topic'}
              </label>
              <input
                id="comm-topic"
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder={lang === 'ar' ? 'مثال: تنسيق الخطوط' : 'e.g. Poster Hierarchy'}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
              />
            </div>
            <div>
              <label htmlFor="comm-note" className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'الملاحظة' : 'Reflection Note'}
              </label>
              <textarea
                id="comm-note"
                rows={4}
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-yellow-400 px-4 py-2.5 text-xs font-bold text-[#050D1E] hover:bg-yellow-300"
            >
              {lang === 'ar' ? 'نشر في الجدار' : 'Post to Community Wall'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
