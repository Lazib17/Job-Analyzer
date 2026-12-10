const OPTIONS = [
  ['en', 'English'],
  ['ja', '日本語'],
];

export default function LanguageToggle({ language, onChange, busy = false, compact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Read in">
      {!compact && (
        <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 font-medium">
          {language === 'ja' ? '表示' : 'Read in'}
        </span>
      )}
      {OPTIONS.map(([value, label]) => {
        const selected = language === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(value)}
            className={`rounded-full font-medium ${
              compact ? 'px-2.5 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
            } ${
              selected
                ? 'bg-white text-navy-950'
                : 'border border-white/20 bg-white/[0.04] text-white/80 hover:text-white'
            }`}
          >
            {label}
          </button>
        );
      })}
      {busy && (
        <span className="text-xs text-white/45">{language === 'ja' ? '翻訳中…' : 'Translating…'}</span>
      )}
    </div>
  );
}
