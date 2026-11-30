'use client';
import React, { useState, useEffect, type ReactNode, type TouchEvent } from 'react';
import './ScrapbookJournal.css';

type JournalSpread = {
  left: ReactNode;
  right: ReactNode;
};

type FlipState = {
  active: boolean;
  isFlipped: boolean;
  frontContent: ReactNode;
  backContent: ReactNode;
};

/**
 * Natural Tactile Scrapbook Journal
 * - Cover & Pages 01 to 05: Handwritten Script ('Caveat')
 * - Page 01: Includes taped wireframe sketch illustration
 * - Page 03: Diagonal staggered sticky notes + robot hand sticker
 * - Page 04: 4 scattered stickers (using seo-goals1.png)
 * - Page 06 (Contact Page): Modern Sans ('Space Grotesk')
 */
export default function ScrapbookJournal() {
  const [currentSpread, setCurrentSpread] = useState(0);
  const [visualSpread, setVisualSpread] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [flipState, setFlipState] = useState<FlipState>({
    active: false,
    isFlipped: false,
    frontContent: null,
    backContent: null
  });

  const totalSpreads = 4;

  const spreads: JournalSpread[] = [
    // Spread 0: Closed Cover (Handwritten)
    {
      left: null,
      right: (
        <>
          <div className="cover-emboss-border" />
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
            <div>
              <div className="washi-tape" style={{ top: '24px', left: '24px', width: '120px', transform: 'rotate(-2deg)' }}>
                STELLYX
              </div>

              <div style={{ marginTop: '64px' }}>
                <h1 className="cover-title-handwritten">
                  What We <br /><span>Build</span>
                </h1>
                <p className="cover-subtitle-handwritten">
                  From custom web &amp; UI/UX to AI automations, SEO &amp; digital growth.
                </p>
              </div>
            </div>

            {/* Technical System Blueprint Stamp */}
            <div className="cover-stamp" title="Technical Capabilities Verified">
              <svg viewBox="0 0 100 100" className="stamp-svg">
                <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.5 2" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line x1="50" y1="2" x2="50" y2="7" stroke="currentColor" strokeWidth="1.5" />
                <line x1="50" y1="93" x2="50" y2="98" stroke="currentColor" strokeWidth="1.5" />
                <line x1="2" y1="50" x2="7" y2="50" stroke="currentColor" strokeWidth="1.5" />
                <line x1="93" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="1.5" />
                <path id="stampCurveTopJsx" d="M 15 50 A 35 35 0 1 1 85 50" fill="none" />
                <text fontFamily="'Space Grotesk', monospace" fontSize="6.8" fontWeight="700" letterSpacing="1.4" fill="currentColor">
                  <textPath href="#stampCurveTopJsx" startOffset="50%" textAnchor="middle">
                    ENGINEERING &amp; DESIGN
                  </textPath>
                </text>
                <path id="stampCurveBottomJsx" d="M 85 50 A 35 35 0 0 1 15 50" fill="none" />
                <text fontFamily="'Space Grotesk', monospace" fontSize="6.5" fontWeight="700" letterSpacing="1.3" fill="currentColor">
                  <textPath href="#stampCurveBottomJsx" startOffset="50%" textAnchor="middle">
                    PRODUCTION READY
                  </textPath>
                </text>
                <circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 1.5" />
                <text x="50" y="54" fontFamily="'Space Grotesk', monospace" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">
                  &lt;/&gt;
                </text>
              </svg>
            </div>

            <div className="cover-bottom-row">
              <div className="cover-prompt-handwritten">
                ✦ Click to open &rarr;
              </div>
              <div className="cover-index-tag">VOL. 01</div>
            </div>
          </div>
        </>
      )
    },
    // Spread 1: Page 1 (Wireframe Sketch) & Page 2 (Handwritten)
    {
      left: (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="washi-tape" style={{ top: '20px', right: '24px', width: '80px', transform: 'rotate(1.5deg)' }}>01</div>
            <h2 className="handwritten-header" style={{ marginTop: '20px' }}>Website <span>development</span></h2>
            <p className="handwritten-body">
              We build responsive, modern websites that bring your brand to life, create credibility and turn visitors into customers.
            </p>
          </div>
          <div className="page-sketch-wrap">
            <img
              src="/journel/web-dev.png"
              onError={(e) => { e.currentTarget.src = "public/journel/web-dev.png"; }}
              alt="Website development wireframe"
              className="page-sketch-img"
            />
          </div>
        </div>
      ),
      right: (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="washi-tape kraft" style={{ top: '20px', left: '24px', width: '80px', transform: 'rotate(-1.5deg)' }}>02</div>
            <h2 className="handwritten-header" style={{ marginTop: '20px' }}>UI / UX <span>designing</span></h2>
            <p className="handwritten-body">
              We design intuitive and engaging digital experiences that blend beautiful visuals with effortless usability.
            </p>
          </div>
          {/* UI / UX Design Illustration */}
          <div className="page-uiux-wrap">
            <img
              src="/journel/UI.png"
              onError={(e) => { e.currentTarget.src = "public/journel/UI.png"; }}
              alt="UI / UX design illustration"
              className="page-uiux-img"
            />
          </div>
        </div>
      )
    },
    // Spread 2: Page 3 (AI Stickies + Robot Hand) & Page 4 (4 Scattered SEO Stickers)
    {
      left: (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="washi-tape" style={{ top: '20px', right: '24px', width: '80px', transform: 'rotate(1deg)' }}>03</div>
            <h2 className="handwritten-header" style={{ marginTop: '20px' }}>AI <span>automations</span></h2>
            <p className="handwritten-body">
              We simplify everyday processes with intelligent automation and AI-powered solutions that save time and improve efficiency.
            </p>
          </div>
          <div className="ai-stickies-container">
            <div className="ai-top-row">
              <div className="ai-sticky-item sticky-top">
                <img
                  src="/journel/ai-sticky-1.png"
                  onError={(e) => { e.currentTarget.src = "public/journel/ai-sticky-1.png"; }}
                  alt="AI flow task sticky note"
                  className="ai-sticky-img"
                />
              </div>
              <div className="ai-sticker-robot" title="Automated Task Execution">
                <img
                  src="/journel/ai-sticky-3.png"
                  onError={(e) => { e.currentTarget.src = "public/journel/ai-sticky-3.png"; }}
                  alt="Robot hand checking task"
                  className="ai-robot-img"
                />
              </div>
            </div>
            <div className="ai-sticky-item sticky-bottom">
              <img
                src="/journel/ai-sticky-2.png"
                onError={(e) => { e.currentTarget.src = "public/journel/ai-sticky-2.png"; }}
                alt="Trigger workflow done sticky note"
                className="ai-sticky-img"
              />
            </div>
          </div>
        </div>
      ),
      right: (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="washi-tape kraft" style={{ top: '20px', left: '24px', width: '80px', transform: 'rotate(-2deg)' }}>04</div>
            <h2 className="handwritten-header" style={{ marginTop: '20px' }}>SEO GEO's <span>optimization</span></h2>
            <p className="handwritten-body">
              We help brands get discovered across search engines and AI-powered platforms through smarter visibility strategies.
            </p>
          </div>
          {/* 3 Scattered SEO Stickers (re-arranged: goals top-right enlarged, laptop mid-left, search bottom-right) */}
          <div className="seo-stickers-grid">
            <div className="seo-sticker sticker-goals" title="SEO Goals">
              <img
                src="/journel/seo-goals1.png"
                onError={(e) => { e.currentTarget.src = "public/journel/seo-goals1.png"; }}
                alt="SEO Goals Sticker"
              />
            </div>
            <div className="seo-sticker sticker-laptop" title="Search Visibility">
              <img
                src="/journel/seo-laptop.png"
                onError={(e) => { e.currentTarget.src = "public/journel/seo-laptop.png"; }}
                alt="SEO Laptop Sticker"
              />
            </div>
            <div className="seo-sticker sticker-search" title="Optimize Search">
              <img
                src="/journel/seo-search.png"
                onError={(e) => { e.currentTarget.src = "public/journel/seo-search.png"; }}
                alt="SEO Magnifying Glass Sticker"
              />
            </div>
          </div>
        </div>
      )
    },
    // Spread 3: Page 5 (Marketing) & Page 6 (Contact - Space Grotesk)
    {
      left: (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="washi-tape" style={{ top: '20px', right: '24px', width: '80px', transform: 'rotate(1.5deg)' }}>05</div>
            <h2 className="handwritten-header" style={{ marginTop: '20px' }}>Digital marketing &amp; <span>social media</span></h2>
            <p className="handwritten-body">
              We grow your digital presence through creative campaigns, content strategies and social media that connect your brand with the right audience.
            </p>
          </div>
          {/* Digital Marketing Illustration */}
          <div className="page-marketing-wrap">
            <img
              src="/journel/digi-mar.png"
              onError={(e) => { e.currentTarget.src = "public/journel/digi-mar.png"; }}
              alt="Digital marketing and social media illustration"
              className="page-marketing-img"
            />
          </div>
        </div>
      ),
      right: (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div className="washi-tape translucent" style={{ top: '20px', left: '24px', width: '100px', transform: 'rotate(-2deg)' }}>CONTACT</div>
          <h2 className="contact-header" style={{ marginTop: '20px' }}>Need something <span>similar?</span></h2>
          {/* Contact Note Card */}
          <div className="contact-note-card">
            <div className="note-tape"></div>
            <p className="contact-note-body">
              Tell us what you're trying to build. We'll tell you how we'd approach it, what it involves and what it would realistically cost.
            </p>
          </div>
          <div className="contact-cta-box">
            <span>Discuss your project</span>
            <span className="arrow">&rarr;</span>
          </div>
        </div>
      )
    }
  ];

  const turnToSpread = (targetIndex: number) => {
    if (targetIndex === currentSpread || isTurning) return;
    if (targetIndex < 0 || targetIndex >= totalSpreads) return;

    setIsTurning(true);
    setVisualSpread(targetIndex);
    const isForward = targetIndex > currentSpread;

    if (isForward) {
      setFlipState({
        active: true,
        isFlipped: false,
        frontContent: spreads[currentSpread].right,
        backContent: spreads[targetIndex].left
      });

      requestAnimationFrame(() => {
        setFlipState(prev => ({ ...prev, isFlipped: true }));
      });

      setTimeout(() => {
        setCurrentSpread(targetIndex);
        setFlipState({ active: false, isFlipped: false, frontContent: null, backContent: null });
        setIsTurning(false);
      }, 900);

    } else {
      setFlipState({
        active: true,
        isFlipped: true,
        frontContent: spreads[targetIndex].right,
        backContent: spreads[currentSpread].left
      });

      requestAnimationFrame(() => {
        setFlipState(prev => ({ ...prev, isFlipped: false }));
      });

      setTimeout(() => {
        setCurrentSpread(targetIndex);
        setFlipState({ active: false, isFlipped: false, frontContent: null, backContent: null });
        setIsTurning(false);
      }, 900);
    }
  };

  const handleLeftClick = () => {
    if (currentSpread > 0 && !isTurning) {
      turnToSpread(currentSpread - 1);
    }
  };

  const handleRightClick = () => {
    if (currentSpread < totalSpreads - 1 && !isTurning) {
      turnToSpread(currentSpread + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') handleRightClick();
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') handleLeftClick();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSpread, isTurning]);

  // Mobile single-page state & swipe handling
  const [mobilePage, setMobilePage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const coverSpread = spreads[0].right;
  const mobileCoverContent = React.isValidElement<{ children?: ReactNode }>(coverSpread)
    ? React.Children.toArray(coverSpread.props.children)[1] ?? coverSpread
    : coverSpread;

  const mobilePages: ReactNode[] = [
    mobileCoverContent,
    spreads[1].left,
    spreads[1].right,
    spreads[2].left,
    spreads[2].right,
    spreads[3].left,
    spreads[3].right
  ];

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 45;
    if (distance > minSwipeDistance) {
      // Swiped Left -> Next page
      if (mobilePage < mobilePages.length - 1) {
        setMobilePage(prev => prev + 1);
      }
    } else if (distance < -minSwipeDistance) {
      // Swiped Right -> Prev page
      if (mobilePage > 0) {
        setMobilePage(prev => prev - 1);
      }
    }
  };

  const isClosed = visualSpread === 0;

  return (
    <div className="journal-viewport">
      {/* DESKTOP JOURNAL (Screens > 768px - 100% Unchanged) */}
      <div className="desktop-journal">
        <div className={`journal-shadow-rig ${isClosed ? 'is-closed' : ''}`}>
          <div className={`journal-book ${isClosed ? 'is-closed' : ''}`}>

            {/* LEFT PAGE */}
            <div
              className={`page-half left-stack ${isClosed ? 'disabled' : ''}`}
              onClick={handleLeftClick}
              title={isClosed ? "" : "Click to flip backward"}
            >
              <div className="paper-grain" />
              <div className="page-grid" />
              <div className="page-inner">
                {spreads[visualSpread < currentSpread ? visualSpread : currentSpread].left}
              </div>
            </div>

            {/* SPIRAL RIG */}
            <div className="journal-spine-rig">
              <div className="spine-gutter-shadow" />
              {Array.from({ length: 14 }).map((_, idx) => (
                <div key={idx} className="spiral-coil">
                  <div className="punch-hole left" />
                  <div className="spiral-wire" />
                  <div className="punch-hole right" />
                </div>
              ))}
            </div>

            {/* RIGHT PAGE */}
            <div
              className={`page-half right-stack ${currentSpread === totalSpreads - 1 ? 'disabled' : ''}`}
              onClick={handleRightClick}
              title={currentSpread === totalSpreads - 1 ? "" : "Click to flip forward"}
            >
              <div className="paper-grain" />
              <div className="page-grid" />
              <div className="page-inner">
                {spreads[visualSpread > currentSpread ? visualSpread : currentSpread].right}
              </div>
            </div>

            {/* NATURAL 3D TURNING LEAF */}
            {flipState.active && (
              <div className={`flipping-leaf is-animating ${flipState.isFlipped ? 'flipped' : ''}`}>
                <div className="leaf-face front">
                  <div className="paper-grain" />
                  <div className="page-grid" />
                  <div className="page-inner">{flipState.frontContent}</div>
                  <div className="leaf-shading" />
                </div>
                <div className="leaf-face back">
                  <div className="paper-grain" />
                  <div className="page-grid" />
                  <div className="page-inner">{flipState.backContent}</div>
                  <div className="leaf-shading" />
                </div>
              </div>
            )}

            {/* SHADOWS */}
            <div className={`under-page-shadow left-target ${isTurning ? 'active' : ''}`} />
            <div className={`under-page-shadow right-target ${isTurning ? 'active' : ''}`} />

          </div>
        </div>
      </div>

      {/* MOBILE JOURNAL (Screens <= 768px: Single-page view with Option A Left Spiral & Touch Swipe) */}
      <div
        className="mobile-journal"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="mobile-book-card">
          {/* Left Spiral Binding (Option A) */}
          <div className="mobile-spine-rig">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="mobile-spiral-coil">
                <div className="mobile-punch-hole" />
                <div className="mobile-spiral-wire" />
              </div>
            ))}
          </div>

          {/* Single Page Body */}
          <div className="mobile-page-body">
            <div className="paper-grain" />
            <div className="page-grid" />
            <div key={mobilePage} className="page-inner mobile-page-transition">
              {mobilePages[mobilePage]}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Controls */}
        <div className="mobile-nav-bar">
          <button
            className="mobile-nav-btn"
            onClick={() => mobilePage > 0 && setMobilePage(p => p - 1)}
            disabled={mobilePage === 0}
            aria-label="Previous page"
          >
            &#8592;
          </button>
          <div className="mobile-dots">
            {mobilePages.map((_, idx) => (
              <span
                key={idx}
                className={`mobile-dot ${idx === mobilePage ? 'active' : ''}`}
                onClick={() => setMobilePage(idx)}
                title={`Go to page ${idx + 1}`}
              />
            ))}
          </div>
          <button
            className="mobile-nav-btn"
            onClick={() => mobilePage < mobilePages.length - 1 && setMobilePage(p => p + 1)}
            disabled={mobilePage === mobilePages.length - 1}
            aria-label="Next page"
          >
            &#8594;
          </button>
        </div>

        <div className="mobile-swipe-hint">
          &larr; Swipe to flip &rarr;
        </div>
      </div>

    </div>
  );
}
