import { useEffect, useRef, useState } from 'react';
import './IntroLoader.css';

export default function IntroLoader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 350 : 2200;
    let frame = 0;
    const start = performance.now();
    const tick = now => {
      const raw = Math.min(1, (now-start)/duration);
      const eased = 1 - Math.pow(1-raw,3);
      setProgress(Math.min(100, Math.round(eased*100)));
      if(raw<1){frame=requestAnimationFrame(tick);}
      else if(!done.current){done.current=true;onFinish();}
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onFinish]);
  return (
    <div className="ag-loader" role="status" aria-label="Loading Abinesh G portfolio">
      <div className="ag-loader-grid" aria-hidden="true"/>
      <div className="ag-loader-orbit" aria-hidden="true"><i/><i/></div>
      <div className="ag-loader-main">
        <span className="ag-loader-overline">AN EXPERIENCE IN CODE & CURIOSITY</span>
        <div className="ag-loader-title" aria-hidden="true"><span>AG</span><span>.Dev</span></div>
        <p>Initializing creative workspace<span className="ag-loader-dots">...</span></p>
        <div className="ag-loader-bar"><i style={{width:progress+'%'}}/></div>
        <div className="ag-loader-meta"><span>PORTFOLIO / 2026</span><span>{String(progress).padStart(3,'0')}%</span></div>
      </div>
      <span className="ag-loader-corner">CRAFTED WITH INTENTION ✳</span>
    </div>
  );
}
