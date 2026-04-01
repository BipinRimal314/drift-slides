import React, { useState, useEffect, useCallback } from 'react'
import { allSlides } from './slides.jsx'
import { C } from './components.jsx'

// ── Video Script (Speaker Notes per Slide) ──────────────
const SCRIPT = {
  1: `WEBCAM. "Quick: it's 2:37. How much of your hour is left? If your brain just stalled, you're not bad at time. Clocks are bad at communicating. I built something that fixes that. It's called Drift."`,

  2: `SLIDE. "Here's the thing about clocks: they were designed by Babylonians 4,000 years ago. Base-60 was great for dividing the sky into degrees. It's terrible for knowing how much of your hour is left. It's 2:37. How much have you used? Your brain just did modular arithmetic. Mine refuses to."`,

  3: `SLIDE. "So I built Drift. Instead of 2:37, you see 62%. Sixty-two percent of this hour is gone. No math. No conversion. You just know."`,

  4: `SLIDE. "Drift breaks every hour into four phases, each with its own color. Fresh is green: full hour ahead. Flowing is yellow: in the groove. Ticking is orange: time to focus. Closing is red: wrap it up. You don't read the time. You feel it. And if you've ever looked at a clock, done the math, and still had no idea how you felt about the number — that's temporal blindness. That's what Drift is for."`,

  5: `SLIDE. "Here's what it actually looks like. Four screenshots, four phases. Fresh: 12%, green ring barely started. Flowing: 31%, yellow. Ticking: 65%, orange, past halfway. Closing: 85%, red, nine minutes left. The color tells you everything before you even read the number."`,

  6: `SLIDE. "That's the actual menubar. See the 66%? That's Drift. Right there between the battery and the clock. A tiny percentage that updates every second. Color-coded, so even peripheral vision catches the shift from green to red. Click it, and you get the full panel."`,

  7: `SLIDE+PIP. "The panel. That progress ring fills as the hour goes. Pulsing phase dot tells you where you are, plus time remaining. Four-segment bar lights up quarter by quarter. And if your schedule doesn't start on the hour, Time Shift lets you offset the boundary. More on that in a second."`,

  8: `WEBCAM. Pause 2-3 seconds. Let the text land. "Yeah. 95 megabytes. For something that tells you a percentage. Electron bundles an entire Chromium browser to render a number. The original Drift worked. But 'works' and 'belongs on your machine' are different standards. So I rewrote it in native Swift."`,

  9: `SLIDE. "Here's the before and after. Binary went from 95 megs to under 5. Memory from 100 to 20. Startup from 2-3 seconds to under 200 milliseconds. CPU went from measurable to undetectable. Nineteen times smaller. Twelve times faster. For the same app."`,

  10: `TABLE. "The numbers in a table if the bars weren't enough. The native version doesn't just run better. It belongs on your Mac. It's not a web page pretending to be an app anymore."`,

  11: `SLIDE. "Time Shift. Not everyone's hour starts at :00. If you're a night owl, or your meetings always start at :30, you can shift the boundary. Your percentage resets at :30 instead of :00. It's a small thing, but it means Drift matches how you actually think about time, not how the clock forces you to."`,

  12: `WEBCAM. "That's Drift. It's free, it's open source, and the link is in the description. If base-60 never clicked for you — and yes, that's a terrible pun — give it a try. And if you do, tell me in the comments: what phase are you in right now?"`,
}

export default function App() {
  const [current, setCurrent] = useState(0)
  const [showNotes, setShowNotes] = useState(false)
  const [showOverview, setShowOverview] = useState(false)

  const total = allSlides.length

  const go = useCallback((dir) => {
    setCurrent(prev => {
      const next = prev + dir
      if (next < 0) return 0
      if (next >= total) return total - 1
      return next
    })
  }, [total])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        go(1)
      }
      if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
        e.preventDefault()
        go(-1)
      }
      if (e.key === 'Home') { e.preventDefault(); setCurrent(0) }
      if (e.key === 'End') { e.preventDefault(); setCurrent(total - 1) }
      if (e.key === 'n' || e.key === 'N') setShowNotes(p => !p)
      if (e.key === 'o' || e.key === 'O') setShowOverview(p => !p)
      if (e.key === 'f' || e.key === 'F') {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen()
        } else {
          document.exitFullscreen()
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [go, total])

  const SlideComponent = allSlides[current]

  if (showOverview) {
    return (
      <div style={{
        width: '100vw', minHeight: '100vh', background: C.bg,
        padding: 40, overflow: 'auto',
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: 32,
        }}>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif", fontSize: 28, color: C.white,
          }}>Slide Overview</h1>
          <button onClick={() => setShowOverview(false)} style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8,
            color: C.text, padding: '8px 20px', cursor: 'pointer',
            fontFamily: 'Inter, sans-serif', fontSize: 14,
          }}>Close (O)</button>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16,
        }}>
          {allSlides.map((Slide, i) => (
            <div key={i}
              onClick={() => { setCurrent(i); setShowOverview(false) }}
              style={{
                cursor: 'pointer', borderRadius: 8, overflow: 'hidden',
                border: i === current ? `2px solid ${C.fresh}` : `1px solid ${C.border}`,
                background: C.surface, position: 'relative',
                aspectRatio: '16/9',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.04)'
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(74, 222, 128, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                transform: 'scale(0.2)', transformOrigin: 'top left',
                width: '500%', height: '500%', pointerEvents: 'none',
              }}>
                <Slide />
              </div>
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'rgba(0,0,0,0.8)', padding: '4px 8px',
                fontFamily: 'monospace', fontSize: 12, color: C.textMuted,
              }}>
                Slide {i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <div key={current} style={{ animation: 'fadeIn 0.3s ease-out' }}>
        <SlideComponent />
      </div>

      {/* Speaker notes / video script */}
      {showNotes && SCRIPT[current + 1] && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'rgba(15, 20, 25, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: `2px solid ${C.fresh}`,
          padding: '16px 32px',
          animation: 'fadeInUp 0.3s ease-out',
        }}>
          <div style={{
            fontFamily: 'monospace', fontSize: 12, color: C.fresh,
            marginBottom: 6, textTransform: 'uppercase', letterSpacing: 2,
          }}>Video Script — Slide {current + 1}</div>
          <div style={{
            fontFamily: 'Inter, sans-serif', fontSize: 16, color: C.text,
            lineHeight: 1.6,
          }}>{SCRIPT[current + 1]}</div>
        </div>
      )}

      {/* Controls hint */}
      <div style={{
        position: 'absolute', top: 16, right: 20,
        fontFamily: 'monospace', fontSize: 11, color: C.textMuted,
        opacity: 0.5,
      }}>
        &#8592; &#8594; navigate &nbsp;&nbsp; N script &nbsp;&nbsp; O overview &nbsp;&nbsp; F fullscreen
      </div>

      {/* Progress bar — phase gradient */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
        background: C.surface,
      }}>
        <div style={{
          width: `${((current + 1) / total) * 100}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${C.fresh}, ${C.flowing}, ${C.ticking}, ${C.closing})`,
          transition: 'width 0.3s ease',
          boxShadow: '0 0 8px rgba(74, 222, 128, 0.4)',
        }} />
      </div>
    </div>
  )
}
