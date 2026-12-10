import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import ScoreBadge from './ScoreBadge';
import { usePageLanguage } from '../context/PageLanguage';
import { VetraButton, VetraCard } from '@/components/ui/vetra-ui';

const COPY = {
  en: { details: 'Details', save: 'Save', unsave: 'Unsave', analyze: 'Analyze', missing: 'Missing skills' },
  ja: { details: '詳細', save: '保存', unsave: '保存解除', analyze: '分析', missing: '不足スキル' },
};

export default function JobCard({ job, onFavorite, onAnalyze, analyzing }) {
  const { language } = usePageLanguage();
  const copy = COPY[language === 'ja' ? 'ja' : 'en'];
  return (
    <VetraCard hover className="group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <ScoreBadge score={job.compatibility_score} />
            {job.is_favorite && <Star className="w-3.5 h-3.5 text-white fill-white" />}
            {job.source_platform && (
              <span className="vetra-tag capitalize">{job.source_platform}</span>
            )}
          </div>
          <h3 className="text-base font-medium text-white truncate group-hover:text-white/90 transition-colors">
            {job.job_title}
          </h3>
          <p className="text-white/45 text-sm mt-1">{job.company}</p>
          {job.location && (
            <p className="text-white/30 text-xs mt-2 flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              {job.location}
            </p>
          )}
          {job.salary && (
            <p className="text-white/80 text-xs mt-1">{job.salary}</p>
          )}
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <Link to={`/jobs/${job.id}`}>
            <VetraButton variant="secondary" className="text-xs py-2 px-3 w-full">
              {copy.details}
            </VetraButton>
          </Link>
          <VetraButton
            variant="secondary"
            className="text-xs py-2 px-3"
            onClick={() => onFavorite?.(job.id)}
          >
            {job.is_favorite ? copy.unsave : copy.save}
          </VetraButton>
          {job.compatibility_score == null && (
            <VetraButton
              className="text-xs py-2 px-3"
              onClick={() => onAnalyze?.(job.id)}
              loading={analyzing}
            >
              {copy.analyze}
            </VetraButton>
          )}
        </div>
      </div>

      {job.missing_skills?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/[0.05]">
          <p className="text-[11px] uppercase tracking-wider text-white/30 mb-2">{copy.missing}</p>
          <div className="flex flex-wrap gap-1.5">
            {job.missing_skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="text-xs bg-navy-900 text-white/80 px-2 py-0.5 rounded-full border border-white/10"
              >
                {skill}
              </span>
            ))}
            {job.missing_skills.length > 4 && (
              <span className="text-xs text-white/30">+{job.missing_skills.length - 4}</span>
            )}
          </div>
        </div>
      )}
    </VetraCard>
  );
}
