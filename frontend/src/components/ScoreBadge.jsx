import { usePageLanguage } from '../context/PageLanguage';

export default function ScoreBadge({ score }) {
  const { language } = usePageLanguage();
  if (score === null || score === undefined) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide border border-white/[0.08] bg-white/[0.03] text-white/40">
        {language === 'ja' ? '未採点' : 'Unrated'}
      </span>
    );
  }

  let colorClass = 'bg-navy-900 text-white/80 border-white/15';
  if (score >= 80) colorClass = 'bg-white text-navy-950 border-white';
  else if (score >= 60) colorClass = 'bg-navy-700 text-navy-100 border-navy-400/40';
  else if (score >= 40) colorClass = 'bg-navy-800 text-navy-200 border-navy-500/40';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border ${colorClass}`}
    >
      {score}%
    </span>
  );
}
