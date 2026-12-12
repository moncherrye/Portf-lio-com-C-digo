import { useState, type CSSProperties } from 'react';

type Props = { src: string; alt: string; portrait?: boolean; style?: CSSProperties };
export default function ImageSlot({ src, alt, portrait = false, style }: Props) {
  const [failedSrc, setFailedSrc] = useState('');
  if (src && failedSrc !== src) return <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', ...style }} onError={() => setFailedSrc(src)} />;
  return <div role="img" aria-label={`${alt} — imagem a adicionar`} className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[var(--surface)] p-4 text-center text-[var(--secondary-3)]">
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {portrait ? <><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20v-2a7.5 7.5 0 0 1 15 0v2"/></> : <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></>}
    </svg>
    <span className="text-xs tracking-wide">{portrait ? 'Foto pessoal' : alt}</span>
    <span className="text-[10px] uppercase tracking-widest">Imagem a adicionar</span>
  </div>;
}
