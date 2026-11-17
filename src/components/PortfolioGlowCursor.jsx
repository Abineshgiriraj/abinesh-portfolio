import { useEffect, useState } from 'react';
import GlowCursor from './animations/GlowCursor';
import './PortfolioGlowCursor.css';

// Mount the WebGL simulation only for supported desktop pointers.
export default function PortfolioGlowCursor() {
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () => {
      if (!pointer.matches || reduced.matches) { setSupported(false); return; }
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2');
      const ok = Boolean(gl && gl.getExtension('EXT_color_buffer_float'));
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      setSupported(ok);
    };
    check();
    pointer.addEventListener?.('change', check);
    reduced.addEventListener?.('change', check);
    return () => {
      pointer.removeEventListener?.('change', check);
      reduced.removeEventListener?.('change', check);
    };
  }, []);
  if (!supported) return null;
  return (
    <GlowCursor
      className="portfolio-glow-cursor"
      color="#65f59b"
      secondaryColor="#177b46"
      intensity={1.2}
      trailWidth={3.3}
      linger={1.3}
      glow={1.15}
      hotspot={0.8}
      followSpeed={0.68}
      grain={0}
      clickBurst
      quality="medium"
      maxDevicePixelRatio={1.25}
      theme="dark"
    />
  );
}
