import { useEffect, useState } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { NAV_SECTIONS } from '../data/portfolio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const desktopLink = (id: string, label: string) =>
    [
      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      active === id
        ? 'text-marigold-600 dark:text-marigold-300'
        : 'text-aubergine-700/80 hover:text-aubergine-700 dark:text-ice-200/80 dark:hover:text-white',
    ].join(' ');

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-aubergine-900/10 bg-ice-100/90 backdrop-blur-md dark:border-ice-200/10 dark:bg-aubergine-800/90'
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex min-w-0 items-center gap-2.5 text-aubergine-700 dark:text-ice-100"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-aubergine-700 text-ice-50 dark:bg-marigold-400 dark:text-aubergine-900">
            <Code2 className="h-5 w-5" />
          </span>
          <span className="truncate text-base font-semibold tracking-tight sm:text-lg">Haleema Sabir</span>
        </button>

        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_SECTIONS.map((s) => (
            <button key={s.id} type="button" onClick={() => go(s.id)} className={desktopLink(s.id, s.label)}>
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-aubergine-700/20 text-aubergine-700 transition-colors hover:bg-white dark:border-ice-200/20 dark:text-ice-100 dark:hover:bg-aubergine-600 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={[
          'overflow-hidden border-aubergine-900/10 bg-ice-100/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden dark:border-ice-200/10 dark:bg-aubergine-800/95',
          open ? 'max-h-96 border-t' : 'max-h-0',
        ].join(' ')}
      >
        <div className="space-y-1 px-5 py-4">
          {NAV_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              className={[
                'block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors',
                active === s.id
                  ? 'bg-marigold-100 text-aubergine-800 dark:bg-marigold-400/10 dark:text-marigold-200'
                  : 'text-aubergine-700 hover:bg-white dark:text-ice-200 dark:hover:bg-aubergine-600',
              ].join(' ')}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
