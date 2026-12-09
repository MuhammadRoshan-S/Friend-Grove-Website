import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroMonolith } from './components/HeroMonolith';
import { ScrollCinemaReveal } from './components/ScrollCinemaReveal';
import { StudioArtifactShowcase } from './components/StudioArtifactShowcase';
import { ManifestoBand } from './components/ManifestoBand';
import { InteractiveLabSection } from './components/InteractiveLabSection';
import { PrivacyLedgerSection } from './components/PrivacyLedgerSection';
import { PwaInstallSection } from './components/PwaInstallSection';
import { Footer } from './components/Footer';
import { CinemaModal, InstallModal } from './components/Modals';
import { usePwaInstall } from './hooks/usePwaInstall';

export function App() {
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [isImmersiveFilm, setIsImmersiveFilm] = useState(false);
  const [cinemaState, setCinemaState] = useState<{ open: boolean; startTime: number }>({
    open: false,
    startTime: 0,
  });

  const { canNativeInstall, triggerNativeInstall, copied, copyPwaUrl } = usePwaInstall();

  const openInstall = useCallback(() => setInstallModalOpen(true), []);
  const closeInstall = useCallback(() => setInstallModalOpen(false), []);

  const openCinema = useCallback((startTime: number) => {
    setCinemaState({ open: true, startTime });
  }, []);

  const closeCinema = useCallback(() => {
    setCinemaState((prev) => ({ ...prev, open: false }));
  }, []);

  // Scroll smoothly straight into the center of the engulfed full-screen phone plateau
  const scrollToFilm = useCallback(() => {
    const el = document.getElementById('film');
    if (el) {
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = el.offsetTop + scrollable * 0.44;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <Navbar onOpenInstall={openInstall} hidden={isImmersiveFilm} />

      <main>
        {/* ACT I: High-Res 3D Launch Medallion Opening */}
        <HeroMonolith onOpenInstall={openInstall} onScrollToFilm={scrollToFilm} />

        {/* ACT II: Scroll-Zooming Phone -> Full-Screen Video -> Swipe Out to Normal Phone */}
        <ScrollCinemaReveal
          onOpenCinema={openCinema}
          onImmersiveChange={setIsImmersiveFilm}
        />

        {/* ACT III: High-Res Studio 3D Spaces */}
        <StudioArtifactShowcase />

        {/* ACT IV: Sunlit Bone-Ivory Sanctuary Break */}
        <ManifestoBand />

        {/* ACT V: Curated All-India Gifting + Interactive 3D Heritage Lantern */}
        <InteractiveLabSection />

        {/* ACT VI: Zero-Knowledge Privacy Architecture + Medallion Emblem */}
        <PrivacyLedgerSection />

        {/* ACT VII: Download & Home Screen Install Hub */}
        <PwaInstallSection
          canNativeInstall={canNativeInstall}
          onTriggerNativeInstall={triggerNativeInstall}
          copied={copied}
          onCopyUrl={copyPwaUrl}
        />
      </main>

      <Footer />

      <CinemaModal
        open={cinemaState.open}
        startTime={cinemaState.startTime}
        onClose={closeCinema}
      />

      <InstallModal
        open={installModalOpen}
        copied={copied}
        onCopyUrl={copyPwaUrl}
        onClose={closeInstall}
      />
    </>
  );
}

export default App;
