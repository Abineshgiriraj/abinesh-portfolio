import { useEffect, useRef, useState } from 'react';
import './MotionExtras.css';

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Reveal({children, className = '', delay = 0}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !('IntersectionObserver' in window)) return;
    el.classList.add('reveal-prep');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('reveal-visible');
        observer.unobserve(el);
      }
    }, {rootMargin:'0px 0px -25px 0px', threshold:0.05});
    observer.observe(el);
    return () => { el.classList.remove('reveal-prep'); observer.disconnect(); };
  }, []);
  return <div ref={ref} className={'motion-reveal ' + className} style={{'--reveal-delay':delay + 'ms'}}>{children}</div>;
}

export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0, x = 0, y = 0;
    const update = () => { frame = 0; el.style.transform = 'translate3d(' + (x-190) + 'px,' + (y-190) + 'px,0)'; };
    const move = event => { x=event.clientX; y=event.clientY; el.style.opacity='1'; if (!frame) frame=requestAnimationFrame(update); };
    const leave = () => { el.style.opacity='0'; };
    window.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerleave',leave);
    return () => { window.removeEventListener('pointermove',move); document.removeEventListener('pointerleave',leave); cancelAnimationFrame(frame); };
  },[]);
  return <div ref={ref} className="motion-cursor-glow" aria-hidden="true"/>;
}

export function CountNumber({ text }) {
  const ref = useRef(null);
  const [display,setDisplay] = useState(text);
  useEffect(() => {
    const match = /^(\d+)(.*)$/.exec(String(text));
    if (!match || prefersReduced() || !('IntersectionObserver' in window)) return;
    let frame=0; let ran=false; const value=Number(match[1]), suffix=match[2];
    const start=()=> {
      if(ran)return; ran=true; const t0=performance.now();
      const tick=(now)=>{
        const t=Math.min(1,(now-t0)/1200);
        setDisplay(Math.round(value*(1-Math.pow(1-t,3)))+suffix);
        if(t<1)frame=requestAnimationFrame(tick);
      };
      frame=requestAnimationFrame(tick);
    };
    const observer=new IntersectionObserver(([e])=>{if(e.isIntersecting){start();observer.disconnect();}},{threshold:.4});
    observer.observe(ref.current);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[text]);
  return <span ref={ref}>{display}</span>;
}

export function SkillMarquee({items}) {
  const entries=[...new Set(items)].slice(0,24);
  return <div className="motion-marquee" aria-label="Technology highlights">
    <div className="motion-marquee-track">
      {[0,1].map(copy=><div className="motion-marquee-group" key={copy} aria-hidden={copy===1}>
        {entries.map(item=><span key={item}>{item}<i aria-hidden="true">✦</i></span>)}
      </div>)}
    </div>
  </div>;
}

export function ResumeTicket({resumeUrl,email}) {
  const [torn,setTorn]=useState(false);
  const link=resumeUrl || 'mailto:'+email+'?subject=Resume%20Request';
  const handleOpen=()=>{
    setTorn(true);
    // A real user click directly opens the supplied résumé path.
    const anchor=document.createElement('a');
    anchor.href=link;
    if(resumeUrl) anchor.download='Abinesh_G_Resume.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };
  return <div className={'motion-ticket' + (torn ? ' motion-ticket-torn':'')}>
    <div className="motion-ticket-main">
      <span className="ticket-eyebrow">ACCESS PASS / ABINESH G</span>
      <strong>{resumeUrl ? 'MY RÉSUMÉ':'REQUEST MY RÉSUMÉ'}</strong>
      <span>Software Development · AI / ML</span>
      <a className="ticket-action" href={link} {...(resumeUrl ? {download:'Abinesh_G_Resume.pdf'}:{})}>{resumeUrl ? 'Download résumé ↗':'Request by email ↗'}</a>
    </div>
    <button type="button" className="motion-ticket-stub" onClick={handleOpen} aria-label={resumeUrl ? 'Open or download résumé' : 'Request résumé by email'}>
      <span className="ticket-scissor" aria-hidden="true">✧</span><span>{torn?'GET IT AGAIN':'UNLOCK CV'}</span>
    </button>
  </div>;
}

export function PulseAppreciation() {
  const [liked,setLiked]=useState(false);
  return <button type="button" className={'motion-appreciate'+(liked?' appreciated':'')} onClick={()=>setLiked(!liked)} aria-pressed={liked}>
    <span aria-hidden="true">♥</span>{liked?'Appreciated — thank you!':'Appreciate this portfolio'}
  </button>;
}

export function SectionProgress() {
  const [percent,setPercent]=useState(0);
  useEffect(()=>{
    let raf=0;
    const update=()=>{raf=0;const max=document.documentElement.scrollHeight-innerHeight;setPercent(max>0?Math.max(0,Math.min(100,scrollY/max*100)):0);};
    const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update);};
    window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update();
    return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);cancelAnimationFrame(raf);};
  },[]);
  return <div className="motion-scroll-track" aria-hidden="true"><div style={{width:percent+'%'}}/></div>;
}
