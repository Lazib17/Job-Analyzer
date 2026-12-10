import { usePageLanguage } from '../context/PageLanguage';

export default function ScoreBadge({ score }) {
  const { language } = usePageLanguage();
  if (score === null || score === undefined) {
    return (
      <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-navy-800 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-white/55">
        {language === 'ja' ? '未採点' : 'Unrated'}
      </span>
    );
  }

  let colorClass = 'border-white/[0.08] bg-navy-800 text-white/55';
  if (score >= 80) colorClass = 'border-white bg-white text-ink';
  else if (score >= 60) colorClass = 'border-white/20 bg-white/[0.10] text-white';
  else if (score >= 40) colorClass = 'border-white/10 bg-white/[0.05] text-white/70';

  return (
    <span className={`num inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${colorClass}`}>
      {score}%
    </span>
  );
}
