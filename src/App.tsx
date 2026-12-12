import { PortfolioProvider } from './context/PortfolioContext';
import { AppErrorBoundary } from './components/ui/AppErrorBoundary';
import { LenisProvider } from './components/ui/LenisProvider';
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { CommandPalette } from './components/ui/CommandPalette';
import { ProjectModal } from './components/ui/ProjectModal';
import { Toast } from './components/ui/Toast';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { TechStack } from './sections/TechStack';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';
import { GuestbookFooter } from './sections/GuestbookFooter';

export function App() {
  return (
    <AppErrorBoundary>
      <PortfolioProvider>
        <LenisProvider>
          <div className="relative min-h-screen bg-[#040814] text-[#F1F5F9]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-full focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#040814]"
            >
              Skip to main content
            </a>

            <Preloader />
            <CustomCursor />
            <Navbar />
            <CommandPalette />
            <ProjectModal />
            <Toast />

            <main id="main-content">
              <Hero />
              <About />
              <Education />
              <TechStack />
              <Projects />
              <Contact />
              <GuestbookFooter />
            </main>
          </div>
        </LenisProvider>
      </PortfolioProvider>
    </AppErrorBoundary>
  );
}

export default App;
