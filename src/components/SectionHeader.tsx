import {CopticCrossDivider} from './CopticCrossDivider';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'start';
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-start'} mb-12`}>
      <p
        className={`text-xs sm:text-sm font-semibold tracking-wide ${
          dark ? 'text-[#E6C24B]' : 'text-[#8A1624] dark:text-[#E6C24B]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2 font-display-ar text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight text-balance ${
          dark ? 'text-white' : 'text-[#0E2460] dark:text-slate-100'
        }`}
      >
        {title}
      </h2>
      {isCentered && <CopticCrossDivider tone={dark ? 'light' : 'gold'} className="mt-4" />}
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-200' : 'text-[#525A70] dark:text-slate-300'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
