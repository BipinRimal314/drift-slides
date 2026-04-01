import React from 'react'
import {
  SlideLayout, TitleSlide, SectionHeader, Heading, Body, BigNumber,
  DataTable, TwoColumn, BulletList, PhaseCard, QuoteBox, Screenshot, C,
} from './components.jsx'
import {
  ClockVsPercentage, PhaseTimeline, MenubarMockup,
  ComparisonBars,
} from './diagrams.jsx'

const TOTAL = 12

const S = (num, section, children) => (
  <SlideLayout slideNum={num} totalSlides={TOTAL} section={section}>
    {children}
  </SlideLayout>
)

// ─────────────────────────────────────────────────────────
// SECTION 1: THE PROBLEM (Slides 1-3)
// ─────────────────────────────────────────────────────────

export const Slide01 = () => S(1, null,
  <TitleSlide
    tag="Drift"
    title="It's 2:37. How much of your hour is left?"
    subtitle="If your brain just stalled, this app is for you."
  />
)

export const Slide02 = () => S(2, 'The Problem',
  <>
    <Heading>Clocks Were Designed 4,000 Years Ago</Heading>
    <TwoColumn
      left={
        <div>
          <Body>The Babylonians picked base-60. Useful for astronomy. Less useful for knowing how much of your hour is left.</Body>
          <div style={{ marginTop: 28 }}>
            <BulletList items={[
              '"It\'s 2:37" — how much hour is left?',
              'Is :42 closer to half or three-quarters?',
              'Your brain does math every time you check.',
            ]} />
          </div>
        </div>
      }
      right={
        <div style={{ textAlign: 'center', padding: '30px 0' }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 96, color: C.textMuted,
            animation: 'fadeIn 1s ease-out',
            opacity: 0.7,
          }}>2:37</div>
          <div style={{
            fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, color: C.closing,
            marginTop: 20, animation: 'fadeInUp 0.8s ease-out 0.5s both',
          }}>23 minutes left? 38%? What?</div>
        </div>
      }
    />
  </>
)

export const Slide03 = () => S(3, 'The Problem',
  <>
    <Heading>The Fix: Think in Percentages</Heading>
    <ClockVsPercentage />
    <div style={{ marginTop: 28 }}>
      <Body center muted>62% means you've used most of the hour. No math required.</Body>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// SECTION 2: HOW IT WORKS (Slides 4-7)
// ─────────────────────────────────────────────────────────

export const Slide04 = () => S(4, 'How It Works',
  <>
    <Heading>Four Phases. Four Colors.</Heading>
    <div style={{
      display: 'flex', gap: 24, width: '100%', maxWidth: 1000,
    }}>
      <PhaseCard name="Fresh" range="0–24%" color={C.fresh}
        description="Just started. Full hour ahead." delay={0} />
      <PhaseCard name="Flowing" range="25–49%" color={C.flowing}
        description="Quarter done. In the groove." delay={0.1} />
      <PhaseCard name="Ticking" range="50–74%" color={C.ticking}
        description="Past halfway. Time to focus." delay={0.2} />
      <PhaseCard name="Closing" range="75–100%" color={C.closing}
        description="Wrapping up. Finish strong." delay={0.3} />
    </div>
    <div style={{ marginTop: 28 }}>
      <QuoteBox color={C.ticking}>
        If you've ever looked at a clock, done the math, and still had no idea how you felt about the number: that's temporal blindness. That's what Drift is for.
      </QuoteBox>
    </div>
  </>
)

export const Slide05 = () => S(5, 'How It Works',
  <>
    <Heading>See It In Action</Heading>
    <div style={{
      display: 'flex', gap: 24, alignItems: 'flex-end', justifyContent: 'center',
      width: '100%',
    }}>
      {[
        { src: '/screenshots/fresh.png', label: 'Fresh', pct: '12%', color: C.fresh, delay: 0 },
        { src: '/screenshots/flowing.png', label: 'Flowing', pct: '31%', color: C.flowing, delay: 0.12 },
        { src: '/screenshots/ticking.png', label: 'Ticking', pct: '65%', color: C.ticking, delay: 0.24 },
        { src: '/screenshots/closing.png', label: 'Closing', pct: '85%', color: C.closing, delay: 0.36 },
      ].map((p, i) => (
        <div key={i} style={{ textAlign: 'center', animation: `fadeInUp 0.5s ease-out ${p.delay}s both` }}>
          <Screenshot src={p.src} alt={`${p.label} phase — ${p.pct}`} maxHeight={340} glow={p.color} />
          <div style={{
            fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 700,
            color: p.color, marginTop: 14,
          }}>{p.label}</div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: C.textMuted,
          }}>{p.pct}</div>
        </div>
      ))}
    </div>
  </>
)

export const Slide06 = () => S(6, 'How It Works',
  <>
    <Heading>Lives in Your Menubar</Heading>
    <div style={{
      animation: 'scaleIn 0.5s ease-out both',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '0 4px 30px rgba(0,0,0,0.5)',
      border: `1px solid ${C.border}`,
      marginTop: 8,
    }}>
      <img src="/screenshots/menu-bar.png" alt="Drift in the macOS menubar"
        style={{ width: '100%', maxWidth: 800, display: 'block' }} />
    </div>
    <div style={{
      fontFamily: "'JetBrains Mono', monospace", fontSize: 20, color: C.fresh,
      marginTop: 16, textAlign: 'center',
      animation: 'fadeInUp 0.4s ease-out 0.3s both',
    }}>
      66% — right there in the menubar
    </div>
    <div style={{ marginTop: 40 }}>
      <div style={{
        display: 'flex', gap: 48, width: '100%', maxWidth: 1000, justifyContent: 'center',
      }}>
        {[
          { title: 'Always visible', detail: 'Updates every second. Glanceable.', color: C.fresh },
          { title: 'Color-coded', detail: 'Green to red as the hour drains.', color: C.flowing },
          { title: 'Click to expand', detail: 'Full panel with ring and phases.', color: C.ticking },
        ].map((item, i) => (
          <div key={i} style={{
            flex: 1, textAlign: 'center', animation: `fadeInUp 0.4s ease-out ${0.4 + i * 0.12}s both`,
          }}>
            <div style={{
              width: 10, height: 10, borderRadius: '50%', background: item.color,
              margin: '0 auto 12px',
              animation: `pulseDot 2s ease-in-out ${i * 0.5}s infinite`,
            }} />
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700,
              color: C.white, marginBottom: 8,
            }}>{item.title}</div>
            <div style={{
              fontFamily: 'Inter, sans-serif', fontSize: 20, color: C.textMuted, lineHeight: 1.5,
            }}>{item.detail}</div>
          </div>
        ))}
      </div>
    </div>
  </>
)

export const Slide07 = () => S(7, 'How It Works',
  <>
    <Heading>The Panel</Heading>
    <TwoColumn
      leftFlex={1}
      rightFlex={1.2}
      left={
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Screenshot src="/screenshots/flowing.png" alt="Drift panel — Flowing phase"
            maxHeight={460} glow={C.flowing} />
        </div>
      }
      right={
        <div style={{ paddingTop: 20 }}>
          <BulletList size={24} items={[
            { title: 'Progress ring', detail: 'Fills as the hour progresses. Color matches phase.' },
            { title: 'Phase indicator', detail: 'Pulsing dot and label. Plus time remaining.' },
            { title: 'Segment bar', detail: 'Four segments light up quarter by quarter.' },
            { title: 'Time Shift', detail: 'Offset the hour boundary for night owls.' },
          ]} />
          <div style={{
            marginTop: 20,
            fontFamily: "'JetBrains Mono', monospace", fontSize: 16,
            color: C.textMuted, textTransform: 'uppercase', letterSpacing: 2,
            animation: 'fadeIn 0.6s ease-out 0.6s both',
          }}>Designed for ADHD brains</div>
        </div>
      }
    />
  </>
)

// ─────────────────────────────────────────────────────────
// SECTION 3: THE REWRITE (Slides 8-10)
// ─────────────────────────────────────────────────────────

export const Slide08 = () => S(8, 'The Rewrite',
  <>
    <SectionHeader
      title="V1 was Electron."
      subtitle=""
      color={C.ticking}
    />
    <div style={{
      marginTop: 20,
      animation: 'fadeInUp 1s ease-out 0.5s both',
    }}>
      <Body center muted size={32}>
        95 MB for a clock is a war crime.
      </Body>
    </div>
  </>
)

export const Slide09 = () => S(9, 'The Rewrite',
  <>
    <Heading>Electron vs. Native Swift</Heading>
    <ComparisonBars />
  </>
)

export const Slide10 = () => S(10, 'The Rewrite',
  <>
    <Heading size={48}>The Numbers</Heading>
    <DataTable
      headers={['Metric', 'Electron', 'Native Swift', 'Improvement']}
      rows={[
        ['Binary Size', '~95 MB', '<5 MB', '19x smaller'],
        ['Memory Usage', '~100 MB', '~20 MB', '5x less'],
        ['Startup Time', '2-3 seconds', '<200 ms', '12-15x faster'],
        ['CPU (idle)', '0.1-0.5%', 'Undetectable', 'Zero'],
      ]}
      highlightCol={3}
    />
    <div style={{ marginTop: 28 }}>
      <QuoteBox color={C.fresh}>
        "Works" and "belongs on your machine" are different standards.
      </QuoteBox>
    </div>
  </>
)

// ─────────────────────────────────────────────────────────
// SECTION 4: TIME SHIFT + CLOSING (Slides 11-12)
// ─────────────────────────────────────────────────────────

export const Slide11 = () => S(11, 'One More Thing',
  <>
    <Heading size={48}>Time Shift</Heading>
    <div style={{
      display: 'flex', gap: 48, width: '100%', maxWidth: 800, justifyContent: 'center',
      alignItems: 'center',
    }}>
      <div style={{
        background: C.surface, border: `2px solid ${C.border}`, borderRadius: 20,
        padding: '36px 40px', flex: 1, textAlign: 'center',
        animation: 'scaleIn 0.5s ease-out both',
        transition: 'border-color 0.3s ease',
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 64, color: C.fresh, fontWeight: 700,
        }}>:00</div>
        <div style={{
          fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, color: C.textMuted, marginTop: 14,
        }}>Default</div>
      </div>
      <div style={{
        animation: 'fadeIn 0.5s ease-out 0.3s both',
      }}>
        <span style={{
          fontSize: 48, color: C.flowing,
          animation: 'pulseDot 2s ease-in-out infinite',
          display: 'inline-block',
        }}>&#8594;</span>
      </div>
      <div style={{
        background: C.surface, border: `2px solid ${C.flowing}`, borderRadius: 20,
        padding: '36px 40px', flex: 1, textAlign: 'center',
        animation: 'scaleIn 0.5s ease-out 0.2s both',
        boxShadow: `0 0 30px ${C.flowing}15`,
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: 64, color: C.flowing, fontWeight: 700,
        }}>:30</div>
        <div style={{
          fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, color: C.flowing, marginTop: 14,
        }}>Night Owl</div>
      </div>
    </div>
    <div style={{ marginTop: 36 }}>
      <QuoteBox color={C.flowing}>
        Not everyone's hour starts at :00. Shift the boundary to match how you actually work.
      </QuoteBox>
    </div>
  </>
)

export const Slide12 = () => S(12, null,
  <>
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 120, fontWeight: 700,
        background: `linear-gradient(90deg, ${C.fresh}, ${C.flowing}, ${C.ticking}, ${C.closing})`,
        backgroundSize: '200%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shimmer 4s linear infinite',
        marginBottom: 28,
      }}>
        DRIFT
      </div>
      <div style={{
        fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, color: C.text,
        marginBottom: 20, animation: 'fadeInUp 0.8s ease-out 0.3s both',
      }}>
        Free. Open source. Link in the description.
      </div>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: 24, color: C.fresh,
        animation: 'fadeInUp 0.8s ease-out 0.5s both',
      }}>
        github.com/BipinRimal314/drift
      </div>
      <div style={{
        fontFamily: 'Inter, sans-serif', fontSize: 20, color: C.textMuted,
        marginTop: 16, animation: 'fadeInUp 0.8s ease-out 0.7s both',
      }}>
        macOS 14+ &nbsp;·&nbsp; MIT License &nbsp;·&nbsp; Native Swift
      </div>
      <div style={{
        fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, color: C.flowing,
        marginTop: 36, animation: 'fadeInUp 0.8s ease-out 0.9s both',
        fontStyle: 'italic',
      }}>
        If you try it, tell me: what phase are you in right now?
      </div>
      <div style={{
        display: 'flex', gap: 24, justifyContent: 'center', marginTop: 32,
        animation: 'fadeInUp 0.8s ease-out 1.1s both',
      }}>
        {[
          { label: 'Fresh', color: C.fresh },
          { label: 'Flowing', color: C.flowing },
          { label: 'Ticking', color: C.ticking },
          { label: 'Closing', color: C.closing },
        ].map((p, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{
              width: 12, height: 12, borderRadius: '50%', background: p.color,
              animation: `pulseDot 2s ease-in-out ${i * 0.5}s infinite`,
              boxShadow: `0 0 10px ${p.color}60`,
            }} />
            <span style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: p.color,
            }}>{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  </>
)

export const allSlides = [
  Slide01, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07,
  Slide08, Slide09, Slide10, Slide11, Slide12,
]
