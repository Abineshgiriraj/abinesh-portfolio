import { useEffect, useRef } from 'react';
import './CursorTrail.css';

/**
 * Lightweight pointer follower that keeps the native cursor usable.
 * On touchscreens and when reduced motion is preferred the effect is disabled.
 */
export default function CursorTrail() {
  const root = useRef(null);

  useEffect(() => {
    const node = root.current;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!node || motionQuery.matches || !pointerQuery.matches) return undefined;

    const dot = node.querySelector('.ag-cursor-dot');
    const ring = node.querySelector('.ag-cursor-ring');
    let x = -100, y = -100, ringX = -100, ringY = -100;
    let visible = false, hover = false, pressed = false, raf = 0;

    const render = () => {
      ringX += (x - ringX) * 0.19;
      ringY += (y - ringY) * 0.19;
      dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
      ring.style.transform = 'translate3d(' + ringX + 'px,' + ringY + 'px,0) translate(-50%,-50%) scale(' + (pressed ? 0.73 : hover ? 1.56 : 1) + ')';
      raf = requestAnimationFrame(render);
    };

    const syncTarget = target => {
      if (!(target instanceof Element)) return;
      hover = Boolean(target.closest('a, button, [role="button"], summary, input, textarea, select, [data-cursor="interactive"]'));
      node.classList.toggle('ag-cursor-hover', hover);
      node.classList.toggle('ag-cursor-text', Boolean(target.closest('input, textarea, [contenteditable="true"]')));
    };
    const move = event => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      x = event.clientX; y = event.clientY;
      if (!visible) { visible = true; ringX = x; ringY = y; node.classList.add('ag-cursor-visible'); }
      syncTarget(event.target);
    };
    const down = () => { pressed = true; node.classList.add('ag-cursor-click'); };
    const up = () => { pressed = false; node.classList.remove('ag-cursor-click'); };
    const leave = () => { visible = false; node.classList.remove('ag-cursor-visible'); };
    const visibility = () => { if (document.hidden) leave(); };
    const disable = () => { if (motionQuery.matches || !pointerQuery.matches) leave(); };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', visibility);
    motionQuery.addEventListener?.('change', disable);
    pointerQuery.addEventListener?.('change', disable);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', visibility);
      motionQuery.removeEventListener?.('change', disable);
      pointerQuery.removeEventListener?.('change', disable);
    };
  }, []);

  return (
    <div className="ag-cursor-trail" ref={root} aria-hidden="true">
      <span className="ag-cursor-ring" />
      <span className="ag-cursor-dot" />
    </div>
  );
}
