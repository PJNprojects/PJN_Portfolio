import { useEffect, useRef, useState } from 'react';
import { chat, faqs, instruction, localAnswer } from '../content/faq';
import { askAssistant, hasFirebase } from '../lib/firebase';

type Line = { from: 'bot' | 'user'; text: string };

const chips = faqs.filter((f) => f.chip);

/**
 * The help desk in the corner. With Firebase AI Logic configured, a Gemini model answers from the
 * FAQ (and only from it). Without it, or when the model cannot be reached, the closest FAQ answer
 * is shown instead, so the widget always works. Nothing is loaded until the visitor opens it.
 */
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([{ from: 'bot', text: chat.hello }]);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const asked = useRef(0);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // The help section's button opens the desk.
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('pjn:open-chat', show);
    return () => window.removeEventListener('pjn:open-chat', show);
  }, []);

  useEffect(() => {
    if (!open) return;
    input.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [lines, open]);

  const setLast = (t: string) => setLines((all) => [...all.slice(0, -1), { from: 'bot', text: t }]);

  async function ask(question: string) {
    const q = question.trim().slice(0, chat.maxLength);
    if (!q || busy) return;
    setText('');
    if (asked.current >= chat.maxQuestions) {
      setLines((all) => [...all, { from: 'user', text: q }, { from: 'bot', text: chat.limit }]);
      return;
    }
    asked.current += 1;
    setBusy(true);
    setLines((all) => [...all, { from: 'user', text: q }, { from: 'bot', text: chat.thinking }]);
    try {
      if (!hasFirebase) throw new Error('assistant not configured');
      const answer = await askAssistant(q, instruction, setLast);
      setLast(answer.trim() || chat.unknown);
    } catch (error) {
      // Say why in the console, so a setup problem (model name, App Check, quota) can be read off.
      if (hasFirebase) console.warn('Help assistant fell back to the FAQ:', error);
      setLast(localAnswer(q));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={'desk' + (open ? ' is-open' : '')}>
      {open && (
        <section className="desk-panel" aria-label={chat.title} data-ui>
          <header>
            <i className="led on" aria-hidden="true" />
            <div>
              <h2>{chat.title}</h2>
              <p>{chat.sub}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)}>{chat.close}</button>
          </header>

          <div className="desk-log" ref={log} role="log" aria-live="polite">
            {lines.map((l, i) => <p key={i} className={'say say-' + l.from}>{l.text}</p>)}
            {lines.length === 1 && (
              <div className="desk-chips">
                {chips.map((f) => <button key={f.q} type="button" onClick={() => ask(f.chip!)}>{f.chip}</button>)}
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); ask(text); }}>
            <label className="visually-hidden" htmlFor="desk-input">{chat.placeholder}</label>
            <input id="desk-input" ref={input} type="text" value={text} maxLength={chat.maxLength} placeholder={chat.placeholder}
              autoComplete="off" onChange={(e) => setText(e.target.value)} />
            <button type="submit" className="btn btn-small" disabled={busy || !text.trim()}>{chat.send}</button>
          </form>
        </section>
      )}

      {!open && (
        <button type="button" className="desk-toggle" aria-expanded={false} onClick={() => setOpen(true)}>
          <i aria-hidden="true" />{chat.open}
        </button>
      )}
    </div>
  );
}
