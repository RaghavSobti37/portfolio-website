import { CodingNavigation } from '@/components/coding/CodingNavigation';
import { CodingHero } from '@/components/coding/CodingHero';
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
        title="Dev Portfolio | Raghav Raj Sobti — Website Designer & Full-stack Developer | BluePolaroid"
        description="Raghav Raj Sobti (BluePolaroid) designs and builds websites, web apps and dashboards in Next.js, React, TypeScript and Node.js. Based in Mumbai, available worldwide."
        path="/coding"
      />
      <CodingNavigation />
      <main id="top">
        <CodingHero />
        <CodingActivity />
        <CodingProjects />
        <CodingSkills />
        <CodingExperience />
        <CodingFooter />
      </main>
    </div>
  );
};

export default Coding;
