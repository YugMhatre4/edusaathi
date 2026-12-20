import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Send,
  Trash2,
  Sparkles,
  Languages,
  UserRound,
  Loader2,
  AlertCircle,
  Info,
  Lightbulb,
} from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PageHeader, Pill, Loading } from '../components/ui';
import RichText from '../components/RichText';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
];

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-1" aria-label="Tutor is typing">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-400" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </span>
  );
}

export default function Tutor() {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [aiEnabled, setAiEnabled] = useState(false);
  const [suggested, setSuggested] = useState([]);
  const [lang, setLang] = useState(user.preferredLanguage || 'en');
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [clearing, setClearing] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    let alive = true;
    api('/tutor/messages')
      .then((d) => {
        if (!alive) return;
        setMessages(d.messages);
        setAiEnabled(d.aiEnabled);
        setSuggested(d.suggestedQuestions || []);
        setLang(d.language || 'en');
      })
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending]);

  async function send(text) {
    const message = (text ?? input).trim();
    if (!message || sending) return;
    setError('');
    setSending(true);
    const tempId = `temp-${Date.now()}`;
    setMessages((list) => [...list, { id: tempId, role: 'user', content: message }]);
    setInput('');
    try {
      const data = await api('/tutor/chat', { method: 'POST', body: { message, language: lang } });
      setMessages((list) => [...list.filter((m) => m.id !== tempId), data.userMessage, data.reply]);
    } catch (err) {
      setMessages((list) => list.filter((m) => m.id !== tempId));
      setError(err.message || 'The tutor could not answer. Please try again.');
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  async function changeLanguage(code) {
    setLang(code);
    try {
      const data = await api('/profile', { method: 'PATCH', body: { preferredLanguage: code } });
      updateUser(data.user);
      showToast(`Tutor language set to ${LANGUAGES.find((l) => l.code === code)?.label}`, 'info');
    } catch (e) {
      showToast('Could not save the language preference.', 'error');
    }
  }

  async function clearChat() {
    if (!messages.length) return;
    setClearing(true);
    try {
      await api('/tutor/messages', { method: 'DELETE' });
      setMessages([]);
      showToast('Chat history cleared.');
    } catch (e) {
      showToast('Could not clear the chat.', 'error');
    } finally {
      setClearing(false);
    }
  }

  if (loading) return <Loading label="Opening the tutor…" />;

  const lastMessage = messages[messages.length - 1];
  const showSuggestions = !sending && lastMessage && lastMessage.role === 'assistant' && (lastMessage.suggestions || []).length > 0;

  return (
    <div>
      <PageHeader
        title="AI Personal Tutor"
        subtitle="Ask an academic question and get a simple explanation, step-by-step working, examples, summaries or practice questions."
        actions={
          <>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
              <Languages className="ml-2 h-4 w-4 text-slate-400" />
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => changeLanguage(l.code)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${lang === l.code ? 'bg-brand-100 text-brand-700' : 'text-slate-500 hover:bg-slate-100'}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <button type="button" className="btn-outline btn-sm" onClick={clearChat} disabled={clearing || !messages.length}>
              <Trash2 className="h-4 w-4" /> Clear chat
            </button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <section className="card flex h-[calc(100vh-230px)] min-h-[540px] flex-col overflow-hidden" aria-label="Chat with the AI tutor">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-blue-500 text-white">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-[15px] font-bold text-slate-900">EduSaathi AI Tutor</div>
                <div className="text-xs text-slate-500">Academic questions · hints first · follow-up questions welcome</div>
              </div>
            </div>
            {aiEnabled ? (
              <Pill tone="emerald"><Sparkles className="h-3 w-3" /> AI model connected</Pill>
            ) : (
              <Pill tone="slate"><Info className="h-3 w-3" /> Demo tutor · offline knowledge base</Pill>
            )}
          </div>

          {!aiEnabled && (
            <div className="border-b border-brand-100 bg-brand-50/70 px-4 py-2.5 text-xs text-brand-800 sm:px-5">
              <strong>Demo mode:</strong> answers come from EduSaathi's built-in knowledge base (no AI API key is configured on the server). They are labelled “Demo tutor” — never shown as live AI output. Set <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">OPENAI_API_KEY</code> in <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">server/.env</code> to connect a live AI model.
            </div>
          )}

          <div className="thin-scroll flex-1 space-y-4 overflow-y-auto bg-[#fbfaff] px-4 py-5 sm:px-5">
            {messages.length === 0 && (
              <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-soft">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-blue-500 text-white">
                  <Bot className="h-6 w-6" />
                </span>
                <h2 className="mt-3 font-display text-lg font-bold text-slate-900">Ask me anything from your courses</h2>
                <p className="mt-1 text-sm text-slate-500">
                  I explain in simple words, give hints before answers, show steps, add examples, summarise topics and make practice questions — in English, Hindi or Marathi.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {suggested.map((q) => (
                    <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 hover:bg-brand-100">
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id} data-role={m.role} className={`flex gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <span
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                    m.role === 'user' ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-700'
                  }`}
                >
                  {m.role === 'user' ? <UserRound className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </span>
                <div className={`max-w-[86%] ${m.role === 'user' ? 'items-end' : ''}`}>
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-tr-md bg-brand-600 text-white'
                        : 'rounded-tl-md border border-slate-200 bg-white text-slate-700 shadow-sm'
                    }`}
                  >
                    {m.role === 'user' ? <div className="whitespace-pre-wrap">{m.content}</div> : <RichText text={m.content} />}
                  </div>
                  {m.role === 'assistant' && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 px-1">
                      {m.topicTitle && <Pill tone="brand">{m.topicTitle}</Pill>}
                      <Pill tone={m.source === 'llm' ? 'blue' : 'slate'}>
                        {m.source === 'llm' ? 'AI model' : 'Demo tutor'}
                      </Pill>
                      {m.notice && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700">
                          <AlertCircle className="h-3.5 w-3.5" /> {m.notice}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex gap-2.5">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="rounded-2xl rounded-tl-md border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
                  <TypingDots />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {showSuggestions && (
            <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white px-4 pb-3 pt-3 sm:px-5">
              {lastMessage.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {error && (
            <div className="mx-4 mb-2 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 sm:mx-5" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </div>
          )}

          <form
            className="flex items-end gap-2 border-t border-slate-200 bg-white p-3 sm:p-4"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label htmlFor="tutor-input" className="sr-only">Ask a question</label>
            <textarea
              id="tutor-input"
              ref={inputRef}
              rows={1}
              className="thin-scroll max-h-32 flex-1 resize-none rounded-xl border border-slate-300 px-3.5 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100"
              placeholder="Ask a question — e.g. “Explain machine learning” or “Solve 2x + 3 = 11”"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={sending}
            />
            <button type="submit" className="btn-primary h-12 w-12 !px-0" disabled={sending || !input.trim()} aria-label="Send question">
              {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-[18px] w-[18px]" />}
            </button>
          </form>
        </section>

        <aside className="space-y-4">
          <div className="card p-4">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Try asking
            </h3>
            <div className="mt-3 space-y-2">
              {suggested.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left text-xs font-semibold leading-snug text-slate-700 transition hover:border-brand-300 hover:bg-brand-50">
                  {q}
                </button>
              ))}
            </div>
          </div>
          <div className="card p-4">
            <h3 className="font-display text-sm font-bold text-slate-900">How the tutor works</h3>
            <ol className="mt-2.5 list-decimal space-y-2 pl-4 text-xs leading-relaxed text-slate-600">
              <li>It reads the intent of your message — explain, hint, steps, example, summary or practice.</li>
              <li>It matches the topic against its knowledge base and your previous question, so follow-ups keep the context.</li>
              <li>Exercises come with a hint first; ask “show me the steps” when you want the full solution.</li>
              <li>Every answer shows whether it came from the <strong>demo tutor</strong> or a connected <strong>AI model</strong>.</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
