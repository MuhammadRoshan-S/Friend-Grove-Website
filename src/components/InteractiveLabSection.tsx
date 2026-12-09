import { useReveal } from '../hooks/useReveal';
import { GiftingSandbox } from './GiftingSandbox';
import { LanternTurntable } from './LanternTurntable';

export function InteractiveLabSection() {
  const { ref: headRef, isVisible: headVisible } = useReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useReveal<HTMLDivElement>();

  return (
    <section id="gifting" className="section-block">
      <div className="rail">
        <div ref={headRef} className={`section-head reveal${headVisible ? ' is-visible' : ''}`}>
          <div>
            <span className="draft-kicker">GIFTING &amp; NAVIGATION</span>
            <h2 className="section-title">Tangible gestures, tactile craft.</h2>
          </div>
          <p className="section-intro">
            Send thoughtfully curated gifts across India and glide between every space in your
            sanctuary with a single turn of the brass lantern.
          </p>
        </div>

        <div ref={gridRef} className={`lab-grid reveal${gridVisible ? ' is-visible' : ''}`}>
          <GiftingSandbox />
          <LanternTurntable />
        </div>
      </div>
    </section>
  );
}
