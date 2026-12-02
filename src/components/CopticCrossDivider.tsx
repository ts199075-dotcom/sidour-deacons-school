export function CopticCrossDivider({
  tone = 'gold',
  className = '',
}: {
  tone?: 'gold' | 'royal' | 'light';
  className?: string;
}) {
  const strokeColor =
    tone === 'light'
      ? 'rgba(255,255,255,0.45)'
      : tone === 'royal'
      ? 'rgba(27,73,200,0.35)'
      : 'rgba(200,155,43,0.55)';
  const crossColor =
    tone === 'light' ? '#E6C24B' : tone === 'royal' ? '#1B49C8' : '#C89B2B';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-24" style={{backgroundColor: strokeColor}} />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M12 2V22M2 12H22M10.2 4.2L12 2L13.8 4.2M10.2 19.8L12 22L13.8 19.8M4.2 10.2L2 12L4.2 13.8M19.8 10.2L22 12L19.8 13.8"
          stroke={crossColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.2" fill={crossColor} />
      </svg>
      <span className="h-px w-16 sm:w-24" style={{backgroundColor: strokeColor}} />
    </div>
  );
}
