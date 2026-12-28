import React from 'react';
import { LandingNavbar } from './LandingNavbar';
import { HeroSection } from './HeroSection';
import { BentoFeaturesSection } from './BentoFeaturesSection';
import { WorkflowSection } from './WorkflowSection';
import { LandingFooter } from './LandingFooter';

export const LandingPage = ({ onNavigate, onOpenStudio }) => {
  return (
    <div className="min-h-screen bg-[#0b0c0f] text-zinc-200 flex flex-col antialiased break-keep">
      <LandingNavbar
        onNavigate={onNavigate}
        onOpenStudio={onOpenStudio}
        currentPath="/"
      />
      <main className="flex-1">
        <HeroSection onOpenStudio={onOpenStudio} onNavigate={onNavigate} />
        <BentoFeaturesSection />
        <WorkflowSection onOpenStudio={onOpenStudio} />
      </main>
      <LandingFooter onNavigate={onNavigate} onOpenStudio={onOpenStudio} />
    </div>
  );
};
