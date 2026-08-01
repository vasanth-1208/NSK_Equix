import React from 'react';
import { QuestionImage as QuestionImageData } from '../types/question';

interface QuestionImageProps {
  image: QuestionImageData;
  alt: string;
}

const DiagramFrame: React.FC<React.PropsWithChildren> = ({ children }) => (
  <div className="w-full bg-slate-950/80 border border-slate-800/80 rounded-2xl p-3 sm:p-5 flex items-center justify-center overflow-hidden shadow-inner mb-4 relative">
    <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/5 via-transparent to-accent-purple/5 pointer-events-none" />
    <div className="relative w-full max-w-md h-48 sm:h-56">{children}</div>
  </div>
);

const CoordinatePlane: React.FC<{ image: Extract<QuestionImageData, { type: 'coordinate-plane' }>; alt: string }> = ({ image, alt }) => {
  const { pointA, pointB } = image;
  const bound = Math.max(5, Math.max(...[...pointA, ...pointB].map((value) => Math.abs(value))) + 1);
  const origin = 200;
  const scale = 145 / bound;
  const toPoint = ([x, y]: [number, number]) => [origin + x * scale, origin - y * scale] as const;
  const [ax, ay] = toPoint(pointA);
  const [bx, by] = toPoint(pointB);
  const ticks = Array.from({ length: bound * 2 + 1 }, (_, index) => index - bound);

  return <DiagramFrame><svg viewBox="0 0 400 400" className="w-full h-full" role="img" aria-label={alt}>
    {ticks.map((tick) => <React.Fragment key={tick}><line x1={origin + tick * scale} y1="40" x2={origin + tick * scale} y2="360" stroke="#1e293b" /><line x1="40" y1={origin - tick * scale} x2="360" y2={origin - tick * scale} stroke="#1e293b" /></React.Fragment>)}
    <line x1="40" y1={origin} x2="360" y2={origin} stroke="#64748b" strokeWidth="2" /><line x1={origin} y1="40" x2={origin} y2="360" stroke="#64748b" strokeWidth="2" />
    <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#60a5fa" strokeWidth="3" strokeDasharray="6 4" />
    <circle cx={ax} cy={ay} r="7" fill="#f59e0b" /><circle cx={bx} cy={by} r="7" fill="#34d399" />
    <text x={ax + 10} y={ay - 10} fill="#fbbf24" fontSize="15" fontWeight="bold">A({pointA[0]}, {pointA[1]})</text><text x={bx + 10} y={by - 10} fill="#6ee7b7" fontSize="15" fontWeight="bold">B({pointB[0]}, {pointB[1]})</text>
    <text x="350" y={origin - 8} fill="#94a3b8" fontSize="13">x</text><text x={origin + 8} y="52" fill="#94a3b8" fontSize="13">y</text>
  </svg></DiagramFrame>;
};

const RightTriangle: React.FC<{ image: Extract<QuestionImageData, { type: 'right-triangle' }>; alt: string }> = ({ image, alt }) => <DiagramFrame><svg viewBox="0 0 400 260" className="w-full h-full" role="img" aria-label={alt}>
  <path d="M75 210 L75 55 L330 210 Z" fill="#1d4ed822" stroke="#60a5fa" strokeWidth="4" strokeLinejoin="round" /><path d="M75 185 L100 185 L100 210" fill="none" stroke="#f59e0b" strokeWidth="3" />
  <text x="36" y="138" fill="#f8fafc" fontSize="19" fontWeight="bold">{image.unknown === 'legA' ? '?' : `${image.legA} cm`}</text><text x="180" y="238" fill="#f8fafc" fontSize="19" fontWeight="bold">{image.legB} cm</text><text x="195" y="110" fill="#fbbf24" fontSize="20" fontWeight="bold">{image.unknown === 'hypotenuse' ? '?' : `${image.hypotenuse} cm`}</text>
  <text x="75" y="35" fill="#94a3b8" fontSize="14">Right-angled triangle</text>
</svg></DiagramFrame>;

const Circle: React.FC<{ image: Extract<QuestionImageData, { type: 'circle' }>; alt: string }> = ({ image, alt }) => <DiagramFrame><svg viewBox="0 0 400 260" className="w-full h-full" role="img" aria-label={alt}>
  <circle cx="200" cy="130" r="90" fill="#1d4ed822" stroke="#60a5fa" strokeWidth="4" /><circle cx="200" cy="130" r="5" fill="#f8fafc" /><line x1="200" y1="130" x2="290" y2="130" stroke="#f59e0b" strokeWidth="4" /><polygon points="290,130 278,124 278,136" fill="#f59e0b" />
  <text x="217" y="118" fill="#fbbf24" fontSize="19" fontWeight="bold">r = {image.radius} cm</text><text x="200" y="244" textAnchor="middle" fill="#94a3b8" fontSize="14">Find the {image.measurement} in terms of π</text>
</svg></DiagramFrame>;

export const QuestionImage: React.FC<QuestionImageProps> = ({ image, alt }) => {
  if (image.type === 'coordinate-plane') return <CoordinatePlane image={image} alt={alt} />;
  if (image.type === 'right-triangle') return <RightTriangle image={image} alt={alt} />;
  return <Circle image={image} alt={alt} />;
};
