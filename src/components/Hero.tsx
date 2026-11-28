import { useEffect, useRef, useState } from 'react';
import { hero, makes, site } from '../content/site';
import { prefersReducedMotion, scrollTo } from '../lib/scroll';
import { useMagnet } from '../lib/useMagnet';

/**
 * First screen: what the studio is, and one part shown in every way we can make it. The part
 * turns on its own, can be dragged round with a mouse or a thumb, and changes material when a
 * process is picked. It is drawn with six CSS faces, so there is no 3D library to download.
 */
export default function Hero() {
  const cta = useMagnet<HTMLAnchorElement>();
  const solid = useRef<HTMLDivElement>(null);
  const [pick, setPick] = useState(0);
  const [touched, setTouched] = useState(false);
  const make = makes[pick];

  // Turning: a slow spin until someone takes hold of it, then it follows the hand and coasts.
  useEffect(() => {
    const el = solid.current;
    if (!el) return;
    const still = prefersReducedMotion();
    let rx = -22, ry = 34, vx = 0, vy = still ? 0 : 0.16;
    let held: { x: number; y: number } | null = null;
    let raf = 0, visible = true;
    const paint = () => { el.style.setProperty('--rx', `${rx}deg`); el.style.setProperty('--ry', `${ry}deg`); };
    const tick = () => {
      if (!held) {
        ry += vy; rx += vx;
        vx *= 0.94;
        vy += ((still ? 0 : 0.16) - vy) * 0.03; // ease back to the idle spin
      }
      rx = Math.max(-70, Math.min(70, rx));
      paint();
      raf = visible && (!still || held || Math.abs(vy) > 0.01 || Math.abs(vx) > 0.01) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const down = (e: PointerEvent) => { el.setPointerCapture(e.pointerId); held = { x: e.clientX, y: e.clientY }; vx = vy = 0; wake(); };
    const move = (e: PointerEvent) => {
      if (!held) return;
      vy = (e.clientX - held.x) * 0.5; vx = (e.clientY - held.y) * -0.5;
      ry += vy; rx += vx;
      held = { x: e.clientX, y: e.clientY };
    };
    const up = () => { held = null; wake(); };
    const key = (e: KeyboardEvent) => {
      const by: Record<string, [number, number]> = { ArrowLeft: [0, -12], ArrowRight: [0, 12], ArrowUp: [12, 0], ArrowDown: [-12, 0] };
      if (!(e.key in by)) return;
      e.preventDefault();
      rx += by[e.key][0]; ry += by[e.key][1]; vy = 0; paint(); wake();
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', key);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
    io.observe(el);
    paint(); wake();
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('keydown', key);
    };
  }, []);

  // Until someone picks a process, the part cycles through them on its own.
  useEffect(() => {
    if (touched || prefersReducedMotion()) return;
    const id = setInterval(() => setPick((p) => (p + 1) % makes.length), 2600);
    return () => clearInterval(id);
  }, [touched]);

  const jump = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollTo(href); };

  return (
    <section className="intro" aria-label="Introduction">
      <div className="intro-copy">
        <h1>
          <span className="line"><span>{hero.line1}</span></span>
          <span className="line l2"><span>{hero.line2}</span></span>
        </h1>
        <p className="intro-support">{site.description}</p>
        <div className="intro-acts">
          <a ref={cta} className="btn" href="#brief" onClick={jump('#brief')}>{hero.cta}</a>
          <a className="link" href="#make" onClick={jump('#make')}>{hero.second}</a>
        </div>
      </div>

      <div className="intro-stage" data-m={make.id}>
        <div className="solid-scene">
          <div className="solid" ref={solid} tabIndex={0} role="img"
            aria-label={`A sample part shown as ${make.name.toLowerCase()}. Drag or use the arrow keys to turn it.`}>
            <i className="f-front" /><i className="f-back" /><i className="f-right" /><i className="f-left" /><i className="f-top" /><i className="f-bottom" />
          </div>
        </div>
        <p className="intro-say" aria-live="polite"><b>{make.name}.</b> {make.line}</p>
        <div className="intro-picks" role="group" aria-label={hero.pickLabel}>
          {makes.map((m, i) => (
            <button key={m.id} type="button" aria-pressed={i === pick} onClick={() => { setTouched(true); setPick(i); }}>
              <i data-m={m.id} aria-hidden="true" />{m.name}
            </button>
          ))}
        </div>
        <p className="intro-hint">{hero.hint}</p>
      </div>
    </section>
  );
}
