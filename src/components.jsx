import React from 'react'

// ── Drift Phase Colors ─────────────────────────────────
export const C = {
  bg: '#0f1419',
  surface: '#1a1f2e',
  border: '#2d3548',
  text: '#e8ecf1',
  textMuted: '#8892a4',
  fresh: '#4ADE80',      // 0-24%
  flowing: '#FACC15',    // 25-49%
  ticking: '#FB923C',    // 50-74%
  closing: '#F87171',    // 75-100%
  accent: '#4ADE80',
  white: '#ffffff',
  blue: '#60A5FA',
  purple: '#A78BFA',
}

// ── Fonts ───────────────────────────────────────────────
const HEADING = "'Space Grotesk', 'Inter', -apple-system, sans-serif"
const BODY = "'Inter', -apple-system, 'Segoe UI', sans-serif"
const MONO = "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace"

// ── Slide Layout ────────────────────────────────────────
export function SlideLayout({ children, section, slideNum, totalSlides }) {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #0f1419 0%, #131a24 25%, #0f1419 50%, #141b20 75%, #0f1419 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 15s ease infinite',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '60px 100px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {children}
      <div style={{
        position: 'absolute',
        bottom: 24,
        right: 36,
        fontFamily: MONO,
        fontSize: 16,
        color: C.textMuted,
        opacity: 0.6,
      }}>
        {slideNum} / {totalSlides}
      </div>
      {section && (
        <div style={{
          position: 'absolute',
          bottom: 24,
          left: 36,
          fontFamily: BODY,
          fontSize: 14,
          color: C.textMuted,
          textTransform: 'uppercase',
          letterSpacing: 2,
          opacity: 0.6,
        }}>
          {section}
        </div>
      )}
    </div>
  )
}

// ── Title Slide ─────────────────────────────────────────
export function TitleSlide({ title, subtitle, tag }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 1000 }}>
      {tag && (
        <div style={{
          fontFamily: MONO,
          fontSize: 18,
          color: C.fresh,
          textTransform: 'uppercase',
          letterSpacing: 4,
          marginBottom: 28,
          animation: 'fadeIn 0.6s ease-out',
        }}>{tag}</div>
      )}
      <h1 style={{
        fontFamily: HEADING,
        fontSize: 84,
        fontWeight: 700,
        color: C.white,
        lineHeight: 1.1,
        marginBottom: 28,
        animation: 'fadeInUp 0.8s ease-out',
      }}>{title}</h1>
      {subtitle && (
        <p style={{
          fontFamily: BODY,
          fontSize: 30,
          color: C.textMuted,
          lineHeight: 1.5,
          animation: 'fadeInUp 0.8s ease-out 0.2s both',
        }}>{subtitle}</p>
      )}
    </div>
  )
}

// ── Section Header ──────────────────────────────────────
export function SectionHeader({ title, subtitle, color = C.white }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 900 }}>
      <h2 style={{
        fontFamily: HEADING,
        fontSize: 64,
        fontWeight: 700,
        color,
        lineHeight: 1.15,
        marginBottom: 20,
        animation: 'fadeInUp 1s ease-out',
      }}>{title}</h2>
      {subtitle && (
        <p style={{
          fontFamily: BODY,
          fontSize: 28,
          color: C.textMuted,
          lineHeight: 1.5,
          animation: 'fadeInUp 1s ease-out 0.25s both',
        }}>{subtitle}</p>
      )}
    </div>
  )
}

// ── Heading ─────────────────────────────────────────────
export function Heading({ children, size = 56, color = C.white }) {
  return (
    <h2 style={{
      fontFamily: HEADING,
      fontSize: size,
      fontWeight: 600,
      color,
      lineHeight: 1.15,
      marginBottom: 36,
      textAlign: 'center',
      width: '100%',
      animation: 'fadeInUp 0.6s ease-out',
    }}>{children}</h2>
  )
}

// ── Body Text ───────────────────────────────────────────
export function Body({ children, center, muted, size = 28 }) {
  return (
    <p style={{
      fontFamily: BODY,
      fontSize: size,
      color: muted ? C.textMuted : C.text,
      lineHeight: 1.6,
      textAlign: center ? 'center' : 'left',
      maxWidth: 900,
    }}>{children}</p>
  )
}

// ── Big Number ──────────────────────────────────────────
export function BigNumber({ number, label, color = C.fresh }) {
  return (
    <div style={{
      textAlign: 'center',
      marginBottom: 28,
      animation: 'bounceIn 0.8s ease-out',
    }}>
      <div style={{
        fontFamily: MONO,
        fontSize: 140,
        fontWeight: 700,
        lineHeight: 1,
        color,
      }}>{number}</div>
      {label && (
        <div style={{
          fontFamily: BODY,
          fontSize: 28,
          color: C.textMuted,
          marginTop: 20,
          animation: 'fadeIn 0.6s ease-out 0.4s both',
        }}>{label}</div>
      )}
    </div>
  )
}

// ── Data Table ──────────────────────────────────────────
export function DataTable({ headers, rows, highlightRow, highlightCol, caption }) {
  return (
    <div style={{ width: '100%', maxWidth: 1000 }}>
      {caption && (
        <div style={{
          fontFamily: BODY, fontSize: 20, color: C.textMuted,
          marginBottom: 16, textAlign: 'center',
        }}>{caption}</div>
      )}
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        fontFamily: BODY,
        fontSize: 24,
        borderRadius: 12,
        overflow: 'hidden',
      }}>
        <thead>
          <tr style={{ animation: 'fadeInUp 0.4s ease-out both' }}>
            {headers.map((h, i) => (
              <th key={i} style={{
                padding: '16px 24px',
                textAlign: i === 0 ? 'left' : 'center',
                color: C.fresh,
                fontWeight: 600,
                borderBottom: `2px solid ${C.border}`,
                fontFamily: MONO,
                fontSize: 18,
                textTransform: 'uppercase',
                letterSpacing: 1.5,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} style={{
              background: highlightRow === ri ? 'rgba(74, 222, 128, 0.08)' : 'transparent',
              animation: `fadeInUp 0.4s ease-out ${ri * 0.12}s both`,
            }}>
              {row.map((cell, ci) => (
                <td key={ci} style={{
                  padding: '14px 24px',
                  textAlign: ci === 0 ? 'left' : 'center',
                  color: highlightCol === ci ? C.fresh : C.text,
                  fontWeight: highlightRow === ri || highlightCol === ci ? 700 : 400,
                  borderBottom: `1px solid ${C.border}`,
                  fontFamily: typeof cell === 'number' || (typeof cell === 'string' && /^[<~\d.]/.test(cell)) ? MONO : BODY,
                }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Two Column ──────────────────────────────────────────
export function TwoColumn({ left, right, gap = 60, leftFlex = 1, rightFlex = 1 }) {
  return (
    <div style={{
      display: 'flex', gap, width: '100%', maxWidth: 1100, alignItems: 'center',
    }}>
      <div style={{ flex: leftFlex, animation: 'slideInLeft 0.5s ease-out both' }}>{left}</div>
      <div style={{ flex: rightFlex, animation: 'slideInRight 0.5s ease-out 0.15s both' }}>{right}</div>
    </div>
  )
}

// ── Bullet List ─────────────────────────────────────────
export function BulletList({ items, numbered, color = C.fresh, size = 26 }) {
  return (
    <div style={{ maxWidth: 900 }}>
      {items.map((item, i) => (
        <div key={i} style={{
          display: 'flex', gap: 18, marginBottom: 22, alignItems: 'flex-start',
          animation: `fadeInUp 0.4s ease-out ${i * 0.1}s both`,
        }}>
          <span style={{
            fontFamily: MONO, fontSize: size - 4, color, minWidth: 28, marginTop: 4,
          }}>
            {numbered ? `${i + 1}.` : '\u2022'}
          </span>
          <span style={{
            fontFamily: BODY, fontSize: size, color: C.text, lineHeight: 1.5,
          }}>
            {typeof item === 'object' ? (
              <>
                <strong style={{ color: C.white }}>{item.title}</strong>
                <br />
                <span style={{ color: C.textMuted, fontSize: size - 4 }}>{item.detail}</span>
              </>
            ) : item}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── Phase Card ──────────────────────────────────────────
export function PhaseCard({ name, range, color, description, delay = 0 }) {
  return (
    <div style={{
      background: C.surface,
      border: `2px solid ${color}`,
      borderRadius: 20,
      padding: '28px 24px',
      textAlign: 'center',
      flex: 1,
      animation: `scaleIn 0.5s ease-out ${delay}s both`,
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-6px)'
      e.currentTarget.style.boxShadow = `0 12px 40px ${color}25`
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}
    >
      <div style={{
        width: 14, height: 14, borderRadius: '50%', background: color,
        margin: '0 auto 14px', boxShadow: `0 0 16px ${color}60`,
        animation: 'pulseDot 2s ease-in-out infinite',
      }} />
      <div style={{
        fontFamily: HEADING, fontSize: 28, fontWeight: 700, color,
        marginBottom: 6,
      }}>{name}</div>
      <div style={{
        fontFamily: MONO, fontSize: 20, color: C.textMuted, marginBottom: 10,
      }}>{range}</div>
      <div style={{
        fontFamily: BODY, fontSize: 18, color: C.textMuted, lineHeight: 1.5,
      }}>{description}</div>
    </div>
  )
}

// ── Quote Box ───────────────────────────────────────────
export function QuoteBox({ children, color = C.fresh }) {
  return (
    <div style={{
      borderLeft: `4px solid ${color}`,
      padding: '24px 36px',
      background: C.surface,
      borderRadius: '0 14px 14px 0',
      maxWidth: 900,
      marginTop: 28,
      animation: 'slideInLeft 0.6s ease-out 0.3s both',
      boxShadow: `-4px 0 24px ${color}15`,
    }}>
      <p style={{
        fontFamily: BODY, fontSize: 26, color: C.text,
        lineHeight: 1.6, fontStyle: 'italic',
      }}>{children}</p>
    </div>
  )
}

// ── Screenshot Image ────────────────────────────────────
export function Screenshot({ src, alt, maxHeight = 500, glow }) {
  return (
    <div style={{
      animation: 'scaleIn 0.5s ease-out both',
      borderRadius: 20,
      overflow: 'hidden',
      boxShadow: glow
        ? `0 8px 40px ${glow}30, 0 0 80px ${glow}10`
        : '0 8px 40px rgba(0,0,0,0.4)',
      border: `1px solid ${C.border}`,
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.02)'
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)'
    }}
    >
      <img src={src} alt={alt} style={{
        maxHeight,
        width: 'auto',
        display: 'block',
      }} />
    </div>
  )
}
