import React from 'react'
import { C } from './components.jsx'

// ── Clock vs Percentage Comparison ──────────────────────
export function ClockVsPercentage() {
  return (
    <svg viewBox="0 0 900 350" style={{ width: '100%', maxWidth: 900 }}>
      {/* Left: Traditional Clock */}
      <text x={200} y={32} textAnchor="middle" fill={C.textMuted}
        fontSize={22} fontWeight={600} fontFamily="Inter, sans-serif">Traditional Clock</text>

      {/* Clock face */}
      <circle cx={200} cy={185} r={110} fill="none" stroke={C.border} strokeWidth={3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 - 90) * Math.PI / 180
        const x1 = 200 + Math.cos(angle) * 96
        const y1 = 185 + Math.sin(angle) * 96
        const x2 = 200 + Math.cos(angle) * 110
        const y2 = 185 + Math.sin(angle) * 110
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.textMuted} strokeWidth={2.5} />
      })}
      <line x1={200} y1={185} x2={200 + Math.cos((60 * Math.PI / 180) - Math.PI/2) * 60}
        y2={185 + Math.sin((60 * Math.PI / 180) - Math.PI/2) * 60}
        stroke={C.textMuted} strokeWidth={5} strokeLinecap="round" />
      <line x1={200} y1={185} x2={200 + Math.cos((222 * Math.PI / 180) - Math.PI/2) * 75}
        y2={185 + Math.sin((222 * Math.PI / 180) - Math.PI/2) * 75}
        stroke={C.textMuted} strokeWidth={3} strokeLinecap="round" />
      <circle cx={200} cy={185} r={5} fill={C.textMuted} />

      <text x={200} y={330} textAnchor="middle" fill={C.textMuted}
        fontSize={32} fontWeight={600} fontFamily="'JetBrains Mono', monospace">2:37 PM</text>

      {/* Arrow */}
      <g style={{ animation: 'fadeIn 0.8s ease-out 0.5s both' }}>
        <line x1={370} y1={185} x2={520} y2={185} stroke={C.fresh} strokeWidth={3}
          markerEnd="url(#clockArrow)" />
      </g>
      <defs>
        <marker id="clockArrow" viewBox="0 0 10 10" refX={9} refY={5}
          markerWidth={8} markerHeight={8} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.fresh} />
        </marker>
      </defs>

      {/* Right: Drift Percentage */}
      <text x={700} y={32} textAnchor="middle" fill={C.fresh}
        fontSize={22} fontWeight={600} fontFamily="Inter, sans-serif">Drift</text>

      {/* Progress ring */}
      <circle cx={700} cy={185} r={110} fill="none" stroke={C.border} strokeWidth={4} />
      <circle cx={700} cy={185} r={110} fill="none" stroke={C.flowing}
        strokeWidth={8} strokeLinecap="round"
        strokeDasharray={`${2 * Math.PI * 110 * 0.62} ${2 * Math.PI * 110}`}
        transform="rotate(-90 700 185)"
        style={{ animation: 'fillProgress 1.5s ease-out' }}
      />
      <text x={700} y={200} textAnchor="middle" fill={C.white}
        fontSize={64} fontWeight={700} fontFamily="'JetBrains Mono', monospace">62%</text>

      <text x={700} y={330} textAnchor="middle" fill={C.flowing}
        fontSize={24} fontFamily="Inter, sans-serif">Flowing into Ticking</text>
    </svg>
  )
}

// ── Phase Timeline ──────────────────────────────────────
export function PhaseTimeline() {
  const phases = [
    { name: 'Fresh', range: '0–24%', color: C.fresh, time: ':00' },
    { name: 'Flowing', range: '25–49%', color: C.flowing, time: ':15' },
    { name: 'Ticking', range: '50–74%', color: C.ticking, time: ':30' },
    { name: 'Closing', range: '75–100%', color: C.closing, time: ':45' },
  ]

  return (
    <svg viewBox="0 0 900 220" style={{ width: '100%', maxWidth: 900 }}>
      {/* Main bar */}
      <rect x={40} y={50} width={820} height={50} rx={25}
        fill="none" stroke={C.border} strokeWidth={2} />

      {phases.map((p, i) => {
        const x = 40 + i * 205
        const barRx = i === 0 ? 25 : 0
        return (
          <g key={i} style={{ animation: `fadeInUp 0.4s ease-out ${i * 0.15}s both` }}>
            {/* Color segment */}
            <rect x={x} y={50} width={205} height={50}
              rx={i === 0 ? 25 : 0}
              fill={p.color} opacity={0.2} />
            {i === 3 && (
              <rect x={x} y={50} width={205} height={50}
                rx={0} fill={p.color} opacity={0.2}
                style={{ borderTopRightRadius: 25, borderBottomRightRadius: 25 }} />
            )}

            {/* Pulsing dot on bar */}
            <circle cx={x + 102} cy={75} r={8} fill={p.color}
              style={{ animation: `pulseDot 2s ease-in-out ${i * 0.4}s infinite` }} />

            {/* Time marker above */}
            <text x={x + 8} y={38} fill={C.textMuted}
              fontSize={18} fontFamily="'JetBrains Mono', monospace">{p.time}</text>

            {/* Phase name below */}
            <text x={x + 102} y={135} textAnchor="middle" fill={p.color}
              fontSize={24} fontWeight={700} fontFamily="'Space Grotesk', sans-serif">{p.name}</text>

            {/* Range */}
            <text x={x + 102} y={162} textAnchor="middle" fill={C.textMuted}
              fontSize={18} fontFamily="'JetBrains Mono', monospace">{p.range}</text>
          </g>
        )
      })}

      {/* End marker */}
      <text x={850} y={38} fill={C.textMuted}
        fontSize={18} fontFamily="'JetBrains Mono', monospace">:00</text>
    </svg>
  )
}

// ── Menubar Mockup ──────────────────────────────────────
export function MenubarMockup() {
  return (
    <svg viewBox="0 0 900 100" style={{ width: '100%', maxWidth: 900 }}>
      {/* Menubar background */}
      <rect x={0} y={15} width={900} height={52} rx={10}
        fill="rgba(30, 30, 30, 0.95)" stroke={C.border} strokeWidth={1.5} />

      {/* Apple logo */}
      <text x={28} y={48} fill={C.textMuted} fontSize={22} fontFamily="system-ui"></text>

      {/* App menus */}
      <text x={70} y={47} fill={C.textMuted} fontSize={16} fontFamily="Inter, sans-serif">Finder</text>
      <text x={140} y={47} fill={C.textMuted} fontSize={16} fontFamily="Inter, sans-serif">File</text>
      <text x={185} y={47} fill={C.textMuted} fontSize={16} fontFamily="Inter, sans-serif">Edit</text>

      {/* Right side */}
      <text x={590} y={47} fill={C.textMuted} fontSize={16} fontFamily="Inter, sans-serif">Wi-Fi</text>

      {/* Battery */}
      <text x={670} y={47} fill={C.textMuted} fontSize={16} fontFamily="'JetBrains Mono', monospace">84%</text>

      {/* DRIFT — highlighted */}
      <rect x={728} y={22} width={68} height={36} rx={8}
        fill={C.fresh} opacity={0.12} stroke={C.fresh} strokeWidth={1.5} />
      <text x={762} y={47} textAnchor="middle" fill={C.fresh}
        fontSize={20} fontWeight={700} fontFamily="'JetBrains Mono', monospace">42%</text>

      {/* Clock */}
      <text x={820} y={47} fill={C.textMuted} fontSize={16}
        fontFamily="Inter, sans-serif">Fri 2:25</text>

      {/* Arrow annotation */}
      <line x1={762} y1={72} x2={762} y2={88} stroke={C.fresh} strokeWidth={2}
        markerEnd="url(#annArrow)" style={{ animation: 'pulseDot 2s ease-in-out infinite' }} />
      <text x={762} y={98} textAnchor="middle" fill={C.fresh}
        fontSize={16} fontWeight={600} fontFamily="Inter, sans-serif">Drift</text>

      <defs>
        <marker id="annArrow" viewBox="0 0 10 10" refX={5} refY={10}
          markerWidth={8} markerHeight={8} orient="auto">
          <path d="M 0 10 L 5 0 L 10 10" fill="none" stroke={C.fresh} strokeWidth={1.5} />
        </marker>
      </defs>
    </svg>
  )
}

// ── Electron vs Native Bars ─────────────────────────────
export function ComparisonBars() {
  const metrics = [
    { label: 'Binary Size', electron: 95, native: 5, unit: 'MB', factor: '19x', color: C.fresh },
    { label: 'Memory', electron: 100, native: 20, unit: 'MB', factor: '5x', color: C.flowing },
    { label: 'Startup', electron: 2500, native: 200, unit: 'ms', factor: '12x', color: C.ticking },
    { label: 'CPU Idle', electron: 0.5, native: 0.01, unit: '%', factor: '50x', color: C.closing },
  ]

  return (
    <svg viewBox="0 0 900 420" style={{ width: '100%', maxWidth: 900 }}>
      {/* Legend */}
      <rect x={560} y={10} width={20} height={20} rx={4} fill={C.textMuted} opacity={0.4} />
      <text x={590} y={26} fill={C.textMuted} fontSize={18} fontFamily="Inter, sans-serif">Electron</text>
      <rect x={710} y={10} width={20} height={20} rx={4} fill={C.fresh} />
      <text x={740} y={26} fill={C.fresh} fontSize={18} fontFamily="Inter, sans-serif">Native Swift</text>

      {metrics.map((m, i) => {
        const y = 70 + i * 88
        const maxBarW = 440
        const electronW = maxBarW
        const nativeW = (m.native / m.electron) * maxBarW

        return (
          <g key={i} style={{ animation: `slideInLeft 0.4s ease-out ${i * 0.15}s both` }}>
            {/* Label */}
            <text x={20} y={y + 22} fill={C.text} fontSize={22}
              fontWeight={600} fontFamily="'Space Grotesk', sans-serif">{m.label}</text>

            {/* Electron bar */}
            <rect x={180} y={y} width={electronW} height={20} rx={10}
              fill={C.textMuted} opacity={0.2} />
            <text x={180 + electronW + 12} y={y + 16} fill={C.textMuted}
              fontSize={18} fontFamily="'JetBrains Mono', monospace">
              ~{m.electron}{m.unit}
            </text>

            {/* Native bar */}
            <rect x={180} y={y + 28} width={Math.max(nativeW, 12)} height={20} rx={10}
              fill={m.color} opacity={0.7}>
            </rect>
            {/* Glow effect on native bar */}
            <rect x={180} y={y + 28} width={Math.max(nativeW, 12)} height={20} rx={10}
              fill={m.color} opacity={0.15}
              style={{ filter: `drop-shadow(0 0 8px ${m.color})` }} />
            <text x={180 + Math.max(nativeW, 12) + 12} y={y + 44} fill={m.color}
              fontSize={18} fontWeight={700} fontFamily="'JetBrains Mono', monospace">
              {'<'}{m.native}{m.unit}
            </text>

            {/* Factor badge */}
            <rect x={800} y={y + 10} width={70} height={30} rx={15}
              fill={m.color} opacity={0.15} />
            <text x={835} y={y + 30} textAnchor="middle" fill={m.color}
              fontSize={18} fontWeight={700} fontFamily="'JetBrains Mono', monospace">
              {m.factor}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ── Architecture Diagram ────────────────────────────────
export function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 900 420" style={{ width: '100%', maxWidth: 900 }}>
      {/* AppKit layer */}
      <rect x={20} y={20} width={860} height={140} rx={16}
        fill="rgba(96, 165, 250, 0.04)" stroke={C.blue} strokeWidth={2} strokeDasharray="8 4" />
      <text x={44} y={50} fill={C.blue} fontSize={18} fontWeight={700}
        fontFamily="'JetBrains Mono', monospace">APPKIT LAYER</text>

      {/* AppKit boxes */}
      {[
        { label: 'NSStatusItem', sub: 'Menubar text', x: 60 },
        { label: 'NSPanel', sub: 'Floating window', x: 340 },
        { label: 'NSMenu', sub: 'Right-click menu', x: 620 },
      ].map((b, i) => (
        <g key={i} style={{ animation: `fadeInUp 0.4s ease-out ${i * 0.1}s both` }}>
          <rect x={b.x} y={70} width={220} height={70} rx={12}
            fill={C.surface} stroke={C.blue} strokeWidth={1.5} />
          <text x={b.x + 110} y={100} textAnchor="middle" fill={C.blue}
            fontSize={20} fontWeight={600} fontFamily="'JetBrains Mono', monospace">{b.label}</text>
          <text x={b.x + 110} y={124} textAnchor="middle" fill={C.textMuted}
            fontSize={16} fontFamily="Inter, sans-serif">{b.sub}</text>
        </g>
      ))}

      {/* Connector: NSPanel down to SwiftUI */}
      <path d="M 450 140 L 450 200" fill="none" stroke={C.purple} strokeWidth={2.5}
        markerEnd="url(#arrP)" style={{ animation: 'fadeIn 0.5s ease-out 0.4s both' }} />

      {/* SwiftUI layer */}
      <rect x={20} y={200} width={860} height={200} rx={16}
        fill="rgba(167, 139, 250, 0.04)" stroke={C.purple} strokeWidth={2} strokeDasharray="8 4" />
      <text x={44} y={232} fill={C.purple} fontSize={18} fontWeight={700}
        fontFamily="'JetBrains Mono', monospace">SWIFTUI VIEWS</text>

      {/* SwiftUI boxes */}
      {[
        { label: 'ProgressRing', x: 60 },
        { label: 'PhaseIndicator', x: 250 },
        { label: 'SegmentBar', x: 440 },
        { label: 'ShiftOverlay', x: 630 },
      ].map((v, i) => (
        <g key={i} style={{ animation: `scaleIn 0.4s ease-out ${0.4 + i * 0.1}s both` }}>
          <rect x={v.x} y={252} width={180} height={56} rx={12}
            fill={C.surface} stroke={C.purple} strokeWidth={1.5} />
          <text x={v.x + 90} y={286} textAnchor="middle" fill={C.purple}
            fontSize={18} fontWeight={600} fontFamily="'JetBrains Mono', monospace">{v.label}</text>
        </g>
      ))}

      {/* Engine box */}
      <rect x={240} y={340} width={420} height={48} rx={12}
        fill={C.surface} stroke={C.fresh} strokeWidth={2.5}
        style={{ animation: 'glowPulse 3s ease-in-out infinite' }} />
      <text x={450} y={370} textAnchor="middle" fill={C.fresh}
        fontSize={20} fontWeight={700} fontFamily="'JetBrains Mono', monospace">
        DriftTimeEngine (@Observable)
      </text>

      {/* Arrow from engine up to views */}
      <path d="M 450 340 L 450 315" fill="none" stroke={C.fresh} strokeWidth={2}
        strokeDasharray="5 3" markerEnd="url(#arrG)" />

      <defs>
        <marker id="arrP" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={7} markerHeight={7} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.purple} />
        </marker>
        <marker id="arrG" viewBox="0 0 10 10" refX={8} refY={5}
          markerWidth={7} markerHeight={7} orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={C.fresh} />
        </marker>
      </defs>
    </svg>
  )
}

// ── File Tree ───────────────────────────────────────────
export function FileTree() {
  const lines = [
    { text: 'Drift/', indent: 0, color: C.fresh },
    { text: 'App/', indent: 1, color: C.blue },
    { text: 'DriftApp.swift', indent: 2, color: C.textMuted },
    { text: 'AppDelegate.swift', indent: 2, color: C.textMuted },
    { text: 'Core/', indent: 1, color: C.fresh },
    { text: 'DriftTimeEngine.swift', indent: 2, color: C.textMuted },
    { text: 'ShiftConfig.swift', indent: 2, color: C.textMuted },
    { text: 'Panel/', indent: 1, color: C.purple },
    { text: '11 SwiftUI views', indent: 2, color: C.textMuted },
    { text: 'Theme/', indent: 1, color: C.flowing },
    { text: 'Colors, Fonts, Animations', indent: 2, color: C.textMuted },
    { text: 'Resources/', indent: 1, color: C.ticking },
    { text: 'JetBrains Mono + Space Grotesk', indent: 2, color: C.textMuted },
  ]

  return (
    <svg viewBox="0 0 520 400" style={{ width: '100%', maxWidth: 480 }}>
      {lines.map((line, i) => {
        const x = 20 + line.indent * 28
        const y = 24 + i * 30
        const isDir = line.indent < 2
        return (
          <g key={i} style={{ animation: `fadeInUp 0.3s ease-out ${i * 0.06}s both` }}>
            {line.indent > 0 && (
              <text x={x - 18} y={y + 6} fill={C.border} fontSize={18}
                fontFamily="'JetBrains Mono', monospace">
                {line.indent === 1 ? '├─' : '  ├─'}
              </text>
            )}
            <text x={x + (line.indent > 0 ? 10 : 0)} y={y + 6} fill={line.color}
              fontSize={18} fontWeight={isDir ? 700 : 400}
              fontFamily="'JetBrains Mono', monospace">
              {line.text}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
