import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface SectionHeadingProps {
  number: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({ number, label, title, description }: SectionHeadingProps) {
  return (
    <div>
      <div className="kicker-row">
        <span className="kicker-number">({number})</span>
        <span className="kicker-label">{label}</span>
        <span className="kicker-rule" />
      </div>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-lede">{description}</p> : null}
    </div>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        'transition-all duration-700 ease-out',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
