import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from './lib/gsap';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/projects';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { BackgroundMusicProvider, useBackgroundMusic } from './components/motion/BackgroundMusic';
import { Preloader } from './components/motion/Preloader';
import { CustomCursor } from './components/motion/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Studio } from './components/sections/Studio';
import { SelectedWork } from './components/sections/SelectedWork';
import { Showreel } from './components/sections/Showreel';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { SoftwareMarquee } from './components/sections/SoftwareMarquee';
import { Contact } from './components/sections/Contact';
import { ProjectViewer } from './components/portfolio/ProjectViewer';

const OBSERVED_SECTIONS = ['studio', 'work', 'showreel', 'services', 'process', 'contact'];

function AppContent() {
  const [revealReady, setRevealReady] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const viewerReturnFocusRef = useRef<HTMLElement | null>(null);
  const wasViewerOpenRef = useRef(false);

  const { pauseForVideo, resumeFromVideo } = useBackgroundMusic();

  // Pause background music while watching any project inside ProjectViewer
  useEffect(() => {
    const isOpen = Boolean(selectedProject);
    if (isOpen && !wasViewerOpenRef.current) {
      wasViewerOpenRef.current = true;
      pauseForVideo();
    } else if (!isOpen && wasViewerOpenRef.current) {
      wasViewerOpenRef.current = false;
      resumeFromVideo();
    }
  }, [selectedProject, pauseForVideo, resumeFromVideo]);

  const handleRevealStart = useCallback(() => {
    setRevealReady(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleOpenProject = useCallback(
    (project: PortfolioProject, triggerEl?: HTMLButtonElement | null) => {
      viewerReturnFocusRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
      setSelectedProject(project);
    },
    [],
  );

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) {
        ScrollTrigger.refresh();
      }
    });
    return () => {
      active = false;
    };
  }, [loaderDone]);

  return (
    <SmoothScroll>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CustomCursor />

      {!loaderDone && (
        <Preloader onRevealStart={handleRevealStart} onComplete={handleLoaderComplete} />
      )}

      <Navbar
        activeSection={activeSection}
        mobileOpen={mobileMenuOpen}
        onOpenMobile={() => setMobileMenuOpen(true)}
        mobileTriggerRef={mobileTriggerRef}
      />

      <MobileMenu
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        returnFocusTo={mobileTriggerRef}
      />

      <main id="main-content">
        <Hero revealReady={revealReady} />
        <Studio />
        <SelectedWork onOpenProject={handleOpenProject} />
        <Showreel onOpenProject={(project) => handleOpenProject(project)} />
        <Services />
        <Process />
        <SoftwareMarquee />
        <Contact />
      </main>

      <Footer />

      <ProjectViewer
        project={selectedProject}
        allProjects={PORTFOLIO_PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        returnFocusTo={viewerReturnFocusRef}
      />
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <BackgroundMusicProvider>
      <AppContent />
    </BackgroundMusicProvider>
  );
}
