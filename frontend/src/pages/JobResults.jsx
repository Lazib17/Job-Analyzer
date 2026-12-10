import { useEffect, useState } from 'react';
import {
  analyzeAllJobs,
  analyzeJob,
  getRankedJobs,
  reanalyzeJob,
  toggleFavorite,
  translateJobPage,
} from '../api/axios';
import JobCard from '../components/JobCard';
import { usePageLanguage } from '../context/PageLanguage';
import {
  AppShell,
  FadeInSection,
  LoadingState,
  PageHeader,
} from '../components/layout/AppShell';
import { VetraButton, VetraCard, VetraInput, VetraSelect } from '../components/ui/vetra-ui';

const COPY = {
  en: {
    eyebrow: 'Rankings',
    title: 'Job results',
    subtitle: (count) => `${count} jobs ranked by AI compatibility score.`,
    scoreNext: 'Score next',
    scoring: 'Scoring…',
    search: 'Search',
    searchPlaceholder: 'Filter by title, company...',
    minScore: 'Min score',
    any: 'Any',
    favorites: 'Favorites only',
    loading: 'Loading jobs...',
    empty: 'No jobs found. Try searching for jobs first.',
    noneToScore: 'No jobs to analyze. Search for jobs first.',
    scored: (analyzed, remaining, reason) =>
      `Scored ${analyzed} jobs. ${remaining} are still waiting. ${reason}`,
    scoreFailed: 'The model could not score that listing.',
    alreadyScored: 'Every job already has a score.',
    bulkFailed: 'Bulk analysis failed',
    analyzeFailed: 'Analysis failed',
    reanalyzeFailed: 'Re-analysis failed',
    favoriteFailed: 'Failed to update favorite',
  },
  ja: {
    eyebrow: 'ランキング',
    title: '求人結果',
    subtitle: (count) => `AIの適合スコアで並べた求人 ${count} 件。`,
    scoreNext: '次を採点',
    scoring: '採点中…',
    search: '検索',
    searchPlaceholder: '職種や会社名で絞り込み',
    minScore: '最低スコア',
    any: '指定なし',
    favorites: '保存済みのみ',
    loading: '求人を読み込み中…',
    empty: '求人がありません。先に検索してください。',
    noneToScore: '分析する求人がありません。先に検索してください。',
    scored: (analyzed, remaining, reason) =>
      `${analyzed}件を採点しました。残り${remaining}件です。${reason}`,
    scoreFailed: 'この求人を採点できませんでした。',
    alreadyScored: 'すべての求人は採点済みです。',
    bulkFailed: '一括分析に失敗しました',
    analyzeFailed: '分析に失敗しました',
    reanalyzeFailed: '再分析に失敗しました',
    favoriteFailed: '保存の更新に失敗しました',
  },
};

export default function JobResults() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzingId, setAnalyzingId] = useState(null);
  const [scoring, setScoring] = useState(false);
  const [filters, setFilters] = useState({
    min_score: '',
    favorites_only: false,
    search_query: '',
  });
  const { language, setBusy } = usePageLanguage();
  const copy = COPY[language === 'ja' ? 'ja' : 'en'];
  const [translations, setTranslations] = useState({});

  useEffect(() => {
    loadJobs();
  }, [filters]);

  useEffect(() => {
    if (language !== 'en' && language !== 'ja') return undefined;
    const pending = jobs.filter((job) => !translations[`${job.id}:${language}`]);
    if (!pending.length) return undefined;
    let cancelled = false;
    setBusy(true);
    Promise.all(
      pending.map((job) =>
        translateJobPage(job.id, language)
          .then(({ data }) => ({ id: job.id, data }))
          .catch(() => ({ id: job.id, data: null }))
      )
    ).then((rows) => {
      if (cancelled) return;
      setTranslations((current) => {
        const next = { ...current };
        rows.forEach((row) => {
          if (row.data) next[`${row.id}:${language}`] = row.data;
        });
        return next;
      });
      setBusy(false);
    });
    return () => {
      cancelled = true;
      setBusy(false);
    };
  }, [jobs, language, translations, setBusy]);

  const displayJob = (job) => {
    const translated = translations[`${job.id}:${language}`];
    if (!translated) return job;
    return {
      ...job,
      job_title: translated.job_title || job.job_title,
      company: translated.company || job.company,
      location: translated.location || job.location,
      salary: translated.salary || job.salary,
      missing_skills: translated.missing_skills?.length
        ? translated.missing_skills
        : job.missing_skills,
    };
  };

  const loadJobs = async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    try {
      const params = {};
      if (filters.min_score) params.min_score = Number(filters.min_score);
      if (filters.favorites_only) params.favorites_only = true;
      if (filters.search_query) params.search_query = filters.search_query;

      const { data } = await getRankedJobs(params);
      setJobs(data);
    } catch (err) {
      console.error('Failed to load jobs', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async (id) => {
    try {
      await toggleFavorite(id);
      loadJobs();
    } catch {
      alert(copy.favoriteFailed);
    }
  };

  const handleAnalyze = async (id) => {
    setAnalyzingId(id);
    try {
      await analyzeJob(id);
      loadJobs();
    } catch (err) {
      alert(err.response?.data?.detail || copy.analyzeFailed);
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleAnalyzeAll = async () => {
    setScoring(true);
    try {
      const { data } = await analyzeAllJobs();
      const failed = data.errors?.length || 0;
      const remaining = data.remaining ?? 0;
      if (!data.total) {
        alert(copy.noneToScore);
      } else if (failed) {
        const reason = data.errors[0]?.error || copy.scoreFailed;
        alert(copy.scored(data.analyzed, remaining, reason));
      } else if (data.analyzed === 0) {
        alert(copy.alreadyScored);
      }
      await loadJobs({ silent: true });
    } catch (err) {
      alert(err.response?.data?.detail || copy.bulkFailed);
    } finally {
      setScoring(false);
    }
  };

  const handleReanalyze = async (id) => {
    setAnalyzingId(id);
    try {
      await reanalyzeJob(id);
      loadJobs();
    } catch (err) {
      alert(err.response?.data?.detail || copy.reanalyzeFailed);
    } finally {
      setAnalyzingId(null);
    }
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto">
        <PageHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle(jobs.length)}
          actions={
            <VetraButton onClick={handleAnalyzeAll} loading={scoring}>
              {scoring ? copy.scoring : copy.scoreNext}
            </VetraButton>
          }
        />

        <FadeInSection delay={0.1}>
          <VetraCard className="mb-8 flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <VetraInput
                label={copy.search}
                placeholder={copy.searchPlaceholder}
                value={filters.search_query}
                onChange={(e) => setFilters({ ...filters, search_query: e.target.value })}
              />
            </div>
            <div className="w-full sm:w-40">
              <VetraSelect
                label={copy.minScore}
                value={filters.min_score}
                onChange={(e) => setFilters({ ...filters, min_score: e.target.value })}
              >
                <option value="">{copy.any}</option>
                <option value="40">40%+</option>
                <option value="60">60%+</option>
                <option value="80">80%+</option>
              </VetraSelect>
            </div>
            <div className="flex items-center gap-2 pb-1">
              <input
                type="checkbox"
                id="fav"
                checked={filters.favorites_only}
                onChange={(e) => setFilters({ ...filters, favorites_only: e.target.checked })}
                className="w-4 h-4 accent-white"
              />
              <label htmlFor="fav" className="text-sm text-white/50">
                {copy.favorites}
              </label>
            </div>
          </VetraCard>
        </FadeInSection>

        {loading ? (
          <LoadingState message={copy.loading} />
        ) : jobs.length === 0 ? (
          <VetraCard className="text-center py-20">
            <p className="text-white/40">{copy.empty}</p>
          </VetraCard>
        ) : (
          <FadeInSection delay={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => (
                <div key={job.id} className="relative">
                  <JobCard
                    job={displayJob(job)}
                    onFavorite={handleFavorite}
                    onAnalyze={handleAnalyze}
                    analyzing={analyzingId === job.id}
                  />
                  {job.compatibility_score && (
                    <button
                      onClick={() => handleReanalyze(job.id)}
                      className="absolute top-4 right-4 text-xs text-white/25 hover:text-white/60 transition-colors"
                      title="Re-run analysis"
                    >
                      ↻
                    </button>
                  )}
                </div>
              ))}
            </div>
          </FadeInSection>
        )}
      </div>
    </AppShell>
  );
}
