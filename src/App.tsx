import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IconoirProvider } from 'iconoir-react';
import { AboutWatermarkSection } from './components/AboutWatermarkSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { Navbar } from './components/Navbar';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesGrid } from './components/ServicesGrid';
import type { ProjectProof } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectProof | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <IconoirProvider iconProps={{ strokeWidth: 1.6 }}>
        <div className="min-h-screen overflow-x-clip bg-[var(--dc-white)] text-[var(--dc-heading)]">
          <Navbar />
          <main>
            <Hero />
            <IntroSection />
            <ServicesGrid />
            <ProcessSection />
            <PortfolioGallery onSelectProject={setSelectedProject} />
            <AboutWatermarkSection />
          </main>
          <ContactFooter />
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </div>
      </IconoirProvider>
    </MotionConfig>
  );
}
