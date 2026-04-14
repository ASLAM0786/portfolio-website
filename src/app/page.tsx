import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import SystemSignalsBar from '@/components/sections/SystemSignalsBar';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import ThinkingSection from '@/components/sections/ThinkingSection';
import ContactSection from '@/components/sections/ContactSection';
import { getProjectPreviews } from '@/lib/projects';
import { getADRPreviews } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Aansari — Staff Software Engineer',
  description:
    "Building identity infrastructure that scales to 100K+ users without becoming the team's single point of failure.",
};

// Server Component — no 'use client'. All data loaded at build time.
export default async function HomePage(): Promise<React.JSX.Element> {
  const [projects, adrs] = await Promise.all([
    getProjectPreviews(),
    getADRPreviews({ limit: 3 }),
  ]);

  return (
    <>
      <HeroSection />
      <SystemSignalsBar />
      <ProjectsGrid projects={projects} />
      <ThinkingSection adrs={adrs} />
      <ContactSection />
    </>
  );
}
