import { CodingNavigation } from '@/components/coding/CodingNavigation';
import { CodingHero } from '@/components/coding/CodingHero';
import { CodingServices } from '@/components/coding/CodingServices';
import { CodingActivity } from '@/components/coding/CodingActivity';
import { CodingProjects } from '@/components/coding/CodingProjects';
import { CodingSkills } from '@/components/coding/CodingSkills';
import { CodingExperience } from '@/components/coding/CodingExperience';
import { CodingFooter } from '@/components/coding/CodingFooter';
import { Seo } from '@/components/Seo';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Coding = () => {
  const { hash } = useLocation();
  /* Nav links from /coding/work land here as /coding#section; scroll once the page has rendered. */
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 50);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Seo
        title="Freelance Web Developer & Designer, Remote | Raghav Raj Sobti"
        description="Hire a remote web developer who designs and builds your whole website. Business sites, redesigns and web apps for clients worldwide. See live projects."
        path="/coding"
        image="https://bluepolaroid.com/project-frames/tsc.jpg"
      />
      <CodingNavigation />
      <main id="top">
        <CodingHero />
        <CodingServices />
        <CodingProjects />
        <CodingSkills />
        <CodingExperience />
        <CodingActivity />
        <CodingFooter />
      </main>
    </div>
  );
};

export default Coding;
