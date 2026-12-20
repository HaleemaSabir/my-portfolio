interface GridLinesProps {
  className?: string;
}

export default function GridLines({ className = '' }: GridLinesProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <div className="container-section relative h-full">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-aubergine-700/5 dark:bg-ice-200/5 sm:block" />
        <div className="absolute left-1/2 top-0 hidden h-full w-px bg-aubergine-700/5 dark:bg-ice-200/5 md:block" />
        <div className="absolute right-5 top-0 hidden h-full w-px bg-aubergine-700/5 dark:bg-ice-200/5 sm:block" />
      </div>
    </div>
  );
}
