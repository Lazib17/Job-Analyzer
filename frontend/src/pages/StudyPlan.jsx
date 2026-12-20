import { useEffect, useState } from 'react';
import { getResume } from '../api/axios';
import ImproveSkills from '../components/ImproveSkills';
import { AppShell, PageHeader } from '../components/layout/AppShell';

export default function StudyPlan() {
  const [hasResume, setHasResume] = useState(false);

  useEffect(() => {
    getResume()
      .then((res) => setHasResume(Boolean(res.data)))
      .catch(() => setHasResume(false));
  }, []);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl">
        <PageHeader
          eyebrow="Study"
          title="StudyPlan"
          subtitle="Your Japanese level, missing skills, and saved study plans."
        />
        <ImproveSkills hasResume={hasResume} />
      </div>
    </AppShell>
  );
}
