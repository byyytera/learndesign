import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, RotateCcw, Loader2 } from 'lucide-react';
import { Lang, UI_COPY, tBi } from '../data/i18n';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface DesignMentorChatProps {
  lang: Lang;
  activeContext: string;
}

export const DesignMentorChat: React.FC<DesignMentorChatProps> = ({
  lang,
  activeContext,
}) => {
  const [open, setOpen] = useState(false);
  const [modelMode, setModelMode] = useState<'gemini-4-hydrogen' | 'gemini-3.1-flash-lite'>(
    'gemini-4-hydrogen'
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const starterPrompts =
    lang === 'ar'
      ? [
          'كيف أرتّب التسلسل البصري لبوستر فعالية؟',
          'اقترح تنسيق خط عربي وإنجليزي متناسق',
          'كيف أطبّق قاعدة 60-30-10 دون ضوضاء بصرية؟',
        ]
      : [
          'How do I fix hierarchy on a crowded event poster?',
          'Suggest a clean Serif + Sans font pairing',
          'How do I apply 60-30-10 color balance in Canva?',
        ];

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          lang,
          context: activeContext,
          model: modelMode,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Unable to reach Design Mentor.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unexpected error reaching Design Mentor.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 rtl:right-auto rtl:left-4 sm:right-6 sm:bottom-6 sm:rtl:left-6">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={tBi(UI_COPY.mentor.buttonLabel, lang)}
          className="inline-flex items-center gap-2.5 rounded-full border border-blue-600/30 bg-white px-4 py-3 text-xs font-bold text-slate-900 shadow-xl transition-transform duration-150 hover:-translate-y-0.5 hover:border-blue-600 dark:border-sky-400/50 dark:bg-[#0B1933] dark:text-slate-50 dark:shadow-2xl dark:hover:border-yellow-400"
        >
          <MessageSquare className="h-4 w-4 text-blue-600 dark:text-yellow-400" />
          <span>{tBi(UI_COPY.mentor.buttonLabel, lang)}</span>
        </button>
      ) : (
        <section
          aria-label={tBi(UI_COPY.mentor.title, lang)}
          className="flex h-[520px] max-h-[80vh] w-[360px] max-w-[92vw] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#071226]"
        >
          {/* Mentor Header */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#0B1933]">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {tBi(UI_COPY.mentor.title, lang)}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {tBi(UI_COPY.mentor.subtitle, lang)}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setErrorMsg(null);
                }}
                aria-label={tBi(UI_COPY.mentor.clear, lang)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Design Mentor"
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-200 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Model Speed/Depth Switch */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-[#F6F7FB] px-4 py-2 text-[11px] dark:border-slate-800/80 dark:bg-[#050D1E]">
            <span className="text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'الوضع:' : 'Mode:'}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setModelMode('gemini-4-hydrogen')}
                className={`rounded px-2 py-0.5 font-semibold ${
                  modelMode === 'gemini-4-hydrogen'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tBi(UI_COPY.mentor.studioMode, lang)}
              </button>
              <button
                type="button"
                onClick={() => setModelMode('gemini-3.1-flash-lite')}
                className={`rounded px-2 py-0.5 font-semibold ${
                  modelMode === 'gemini-3.1-flash-lite'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tBi(UI_COPY.mentor.fastMode, lang)}
              </button>
            </div>
          </div>

          {/* Scrollable Message Thread */}
          <div
            ref={scrollRef}
            className="flex flex-1 flex-col gap-3 overflow-y-auto p-4"
          >
            {messages.length === 0 ? (
              <div className="flex flex-col gap-2.5">
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#0B1933]/70 dark:text-slate-300">
                  {lang === 'ar'
                    ? 'أهلاً بك في استوديو LEARN DESIGN. اسألني عن التسلسل البصري، تنسيق الخطوط، تباين الألوان، أو تحسين بوستر.'
                    : 'Welcome to the LEARN DESIGN Studio Mentor. Ask me about poster hierarchy, font pairings, 60-30-10 color balance, or layout critique.'}
                </p>
                <div className="flex flex-col gap-1.5">
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-blue-700 transition-colors hover:border-blue-500 dark:border-slate-800 dark:bg-[#050D1E] dark:text-sky-300 dark:hover:border-sky-400/50 rtl:text-right"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'self-end bg-blue-600 text-white'
                      : 'self-start border border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              ))
            )}

            {loading && (
              <div className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-[#0B1933] dark:text-slate-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600 dark:text-sky-400" />
                <span>{lang === 'ar' ? 'جارٍ التحليل التصميمي...' : 'Reviewing design principles...'}</span>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-200">
                {errorMsg}
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0B1933]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={tBi(UI_COPY.mentor.placeholder, lang)}
              aria-label={tBi(UI_COPY.mentor.placeholder, lang)}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-[#050D1E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={tBi(UI_COPY.mentor.send, lang)}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-400 text-[#050D1E] transition-colors hover:bg-yellow-300 disabled:opacity-40"
            >
              <Send className="h-4 w-4 rtl:rotate-180" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
