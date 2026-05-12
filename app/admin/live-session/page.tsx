'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, AlertTriangle, ShieldAlert, Activity, BrainCircuit, RotateCcw, Database } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

const REPLAY_EVENTS = [
  { time: 0, label: "Session Start", type: "info", desc: "User initiated session securely via standard login protocol." },
  { time: 8, label: "Normal Interaction", type: "info", desc: "Standard navigation. Input cadence and click entropy matches historical user baseline." },
  { time: 14, label: "Export Sensitive Data", type: "action", desc: "User navigated to /export-data and requested bulk data extraction." },
  { time: 16, label: "Cursor Drift Detected", type: "warning", desc: "Interaction hesitation exceeded historical baseline. Abnormal cursor acceleration and jagged pathing detected." },
  { time: 18, label: "Trust Reduced", type: "critical", desc: "Behavioral telemetry strongly matches automated extraction patterns or active session hijacking." },
  { time: 21, label: "Adaptive Verification Escalated", type: "critical", desc: "Sensitive credential action triggered hard adaptive verification challenge to secure account." },
]

export default function IncidentPlayback() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const duration = 30
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false)
            return duration
          }
          return prev + 0.1
        })
      }, 100)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPlaying, duration])

  const togglePlay = () => setIsPlaying(!isPlaying)
  const jumpForward = () => setCurrentTime(Math.min(duration, currentTime + 5))
  const jumpBackward = () => setCurrentTime(Math.max(0, currentTime - 5))
  const replayIncident = () => {
    setCurrentTime(12)
    setIsPlaying(true)
  }

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60)
    const secs = Math.floor(time % 60)
    const ms = Math.floor((time % 1) * 10)
    return `0${mins}:${secs < 10 ? '0' : ''}${secs}.${ms}`
  }

  // Derive contextual state
  const isSuspicious = currentTime >= 16
  const isCritical = currentTime >= 18
  const currentPhase = isCritical ? 'critical' : isSuspicious ? 'suspicious' : 'trusted'
  const currentScore = isCritical ? 67 : isSuspicious ? 81 : 92
  const humanConfidence = isSuspicious ? Math.max(10, 92 - ((currentTime - 16) * 15)) : 92
  const botRisk = 100 - humanConfidence
  
  const accentColor = currentPhase === 'critical' ? '#E63946' : currentPhase === 'suspicious' ? '#FFA500' : '#D7FF3F'

  // Fake Cursor Movement Logic
  const getCursorPos = () => {
    if (currentTime < 13) return { x: 30 + Math.sin(currentTime) * 10, y: 50 + Math.cos(currentTime) * 10 }
    if (currentTime < 15) return { x: 80, y: 30 } // Moves toward export
    if (currentTime < 18) return { x: 40 + Math.random() * 5, y: 60 + Math.random() * 5 } // Erratic
    return { x: 50, y: 50 } // Centered during modal
  }

  const cursorPos = getCursorPos()

  return (
    <div className="space-y-6 min-h-[800px] flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Incident Forensics</h1>
          <p className="text-[#A1A1AA] text-sm">AI-powered playback engine for behavioral analysis.</p>
        </div>
        
        {/* REPLAY MODE ACTIVE BADGE */}
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border bg-[#FFA500]/10 border-[#FFA500]/30 shadow-[0_0_25px_rgba(255,165,0,0.15)]">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFA500] animate-pulse shadow-[0_0_10px_#FFA500]" />
          <span className="text-sm font-bold uppercase tracking-widest text-[#FFA500]">Replay Mode Active</span>
          <span className="text-sm font-mono text-[#FFA500]/80 ml-2 border-l border-[#FFA500]/30 pl-3 w-[68px] text-right">
            {formatTime(currentTime)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 flex-1">
        
        {/* LEFT SIDEBAR: Session Context */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.05] flex-1">
            <h3 className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-8">Session Context</h3>
            
            <div className="space-y-8">
              <div>
                <div className="text-sm text-neutral-400 mb-1">Session ID</div>
                <div className="text-3xl font-mono text-white font-bold tracking-tight">#A29F</div>
              </div>

              <div>
                <div className="text-sm text-neutral-400 mb-3">Status Transition</div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1.5 rounded-full bg-[#D7FF3F]/10 text-[#D7FF3F] text-xs font-bold uppercase tracking-widest border border-[#D7FF3F]/20">Trusted</span>
                    <span className="text-neutral-500 text-xs font-mono">00:00 - 00:15</span>
                  </div>
                  <div className="w-[1px] h-4 bg-white/[0.1] ml-6" />
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1.5 rounded-full bg-[#FFA500]/10 text-[#FFA500] text-xs font-bold uppercase tracking-widest border border-[#FFA500]/20">Suspicious</span>
                    <span className="text-neutral-500 text-xs font-mono">00:16</span>
                  </div>
                  <div className="w-[1px] h-4 bg-white/[0.1] ml-6" />
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1.5 rounded-full bg-[#E63946]/10 text-[#E63946] text-xs font-bold uppercase tracking-widest border border-[#E63946]/20 ${isCritical ? 'animate-pulse shadow-[0_0_15px_rgba(230,57,70,0.3)]' : ''}`}>Critical</span>
                    <span className="text-neutral-500 text-xs font-mono">00:18</span>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/[0.05]">
                <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#FFA500]" /> Threat Vectors
                </h4>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-[#A1A1AA]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#E63946] mt-1.5" />
                    Interaction velocity exceeds human baseline by 312%.
                  </li>
                  <li className="flex items-start gap-3 text-sm text-[#A1A1AA]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FFA500] mt-1.5" />
                    Targeted navigation directly to sensitive export API.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER MAIN PLAYER */}
        <div className="xl:col-span-6 flex flex-col gap-6">
          <div className="relative flex-1 rounded-[32px] bg-[#020202] border border-white/[0.1] overflow-hidden flex flex-col shadow-2xl min-h-[500px]">
            {/* Cinematic Scanlines & Vignette */}
            <div className="absolute inset-0 pointer-events-none z-50 mix-blend-overlay opacity-30 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.2)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />
            <div className="absolute inset-0 pointer-events-none z-40 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.85)_120%)]" />

            {/* Edge Lighting based on Phase */}
            <motion.div 
              className="absolute inset-0 z-30 pointer-events-none opacity-20"
              animate={{ boxShadow: `inset 0 0 120px ${accentColor}` }}
              transition={{ duration: 0.5 }}
            />

            {/* Simulated UI Feed */}
            <div className="relative flex-1 bg-white/[0.02] m-6 rounded-[24px] overflow-hidden border border-white/[0.05]">
              {/* Fake App Layout */}
              <div className="absolute top-0 left-0 w-48 bottom-0 bg-white/[0.02] border-r border-white/[0.05] p-6 flex flex-col gap-4 hidden sm:flex">
                <div className="w-24 h-6 bg-white/[0.1] rounded-md mb-8" />
                <div className="w-full h-8 bg-white/[0.05] rounded-md" />
                <div className="w-3/4 h-8 bg-white/[0.05] rounded-md" />
                <div className="w-full h-8 bg-white/[0.05] rounded-md" />
              </div>
              
              <div className="absolute top-0 left-0 sm:left-48 right-0 bottom-0 p-8 flex flex-col gap-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="h-8 w-48 bg-white/[0.1] rounded-lg" />
                  
                  {/* Sensitive Action Button */}
                  <div className={`h-10 w-36 border rounded-lg flex items-center justify-center transition-all duration-300 ${currentTime >= 13 && currentTime < 15 ? 'bg-[#D7FF3F]/30 border-[#D7FF3F] shadow-[0_0_30px_rgba(215,255,63,0.3)] scale-105' : 'bg-[#D7FF3F]/10 border-[#D7FF3F]/30'}`}>
                    <Database className="w-4 h-4 text-[#D7FF3F] mr-2" />
                    <span className="text-[#D7FF3F] text-xs font-bold">EXPORT DATA</span>
                  </div>
                </div>
                
                <div className="flex-1 bg-white/[0.02] rounded-2xl border border-white/[0.05]" />
              </div>

              {/* Cursor Overlay */}
              <motion.div
                className="absolute z-50 pointer-events-none flex flex-col items-center"
                animate={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
                transition={{ type: "tween", ease: "linear", duration: 0.1 }}
              >
                <motion.div 
                  className="w-4 h-4 rounded-full"
                  animate={{ 
                    backgroundColor: accentColor,
                    boxShadow: `0 0 20px ${accentColor}` 
                  }}
                />
                <motion.span 
                  className="mt-2 text-[10px] font-mono px-2 py-0.5 rounded font-bold tracking-widest uppercase backdrop-blur-md"
                  animate={{ backgroundColor: `${accentColor}20`, color: accentColor, border: `1px solid ${accentColor}40` }}
                >
                  {isCritical ? 'THREAT' : 'USER'}
                </motion.span>
              </motion.div>

              {/* Anomaly Popups */}
              <AnimatePresence>
                {currentTime >= 16 && currentTime < 18 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050505]/95 backdrop-blur-2xl border border-[#FFA500]/50 p-6 rounded-2xl shadow-[0_0_60px_rgba(255,165,0,0.25)] z-40 flex items-center gap-5"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#FFA500]/10 flex items-center justify-center">
                      <Activity className="w-6 h-6 text-[#FFA500]" />
                    </div>
                    <div>
                      <div className="text-[#FFA500] font-bold tracking-widest uppercase text-sm mb-1">Behavioral Drift Detected</div>
                      <div className="text-neutral-400 text-xs font-mono">Cursor velocity spike: 400%</div>
                    </div>
                  </motion.div>
                )}
                {currentTime >= 21 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 bg-[#050505]/90 backdrop-blur-xl z-40 flex items-center justify-center"
                  >
                    <div className="bg-[#E63946]/10 border border-[#E63946]/40 p-10 rounded-[32px] text-center shadow-[0_0_120px_rgba(230,57,70,0.25)] max-w-md mx-6">
                      <ShieldAlert className="w-20 h-20 text-[#E63946] mx-auto mb-8 animate-pulse" />
                      <h2 className="text-3xl font-black text-white mb-4">Verification Escalated</h2>
                      <p className="text-[#A1A1AA] text-base leading-relaxed">System successfully interrupted sensitive action based on behavioral anomalies.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="h-28 rounded-[24px] bg-white/[0.02] border border-white/[0.05] p-6 flex flex-col justify-center gap-5 backdrop-blur-xl">
            <div className="flex items-center gap-5 w-full">
              <span className="text-xs font-mono text-neutral-500 w-12">{formatTime(currentTime)}</span>
              
              {/* Scrubber */}
              <div className="flex-1 relative h-3 bg-white/[0.05] rounded-full cursor-pointer group" onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const pct = (e.clientX - rect.left) / rect.width
                setCurrentTime(Math.max(0, Math.min(duration, pct * duration)))
              }}>
                <motion.div 
                  className="absolute left-0 top-0 bottom-0 rounded-full"
                  style={{ width: `${(currentTime / duration) * 100}%`, backgroundColor: accentColor }}
                />
                
                {/* Event Markers */}
                {REPLAY_EVENTS.map(ev => (
                  <div 
                    key={ev.time}
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-5 rounded-full bg-white transition-all duration-300 group-hover:scale-y-[1.7] group-hover:shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                    style={{ 
                      left: `${(ev.time / duration) * 100}%`,
                      backgroundColor: ev.type === 'critical' ? '#E63946' : ev.type === 'warning' ? '#FFA500' : '#A1A1AA'
                    }}
                  />
                ))}
              </div>
              
              <span className="text-xs font-mono text-neutral-500 w-12">{formatTime(duration)}</span>
            </div>

            <div className="flex items-center justify-center gap-8">
              <button onClick={jumpBackward} className="text-neutral-500 hover:text-white transition-colors">
                <SkipBack className="w-5 h-5" />
              </button>
              <button 
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform text-black shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
              </button>
              <button onClick={jumpForward} className="text-neutral-500 hover:text-white transition-colors">
                <SkipForward className="w-5 h-5" />
              </button>
              <div className="w-[1px] h-6 bg-white/[0.1] mx-2" />
              <button onClick={replayIncident} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FFA500] hover:text-[#FFA500]/80 transition-colors bg-[#FFA500]/10 px-4 py-2 rounded-full border border-[#FFA500]/20">
                <RotateCcw className="w-4 h-4" /> Replay Incident
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR: AI Intelligence */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.05]">
            <h3 className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-8">Live Intelligence</h3>
            
            <div className="flex items-center justify-between mb-10">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                  <circle cx="56" cy="56" r="48" stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="none" />
                  <motion.circle 
                    cx="56" cy="56" r="48" 
                    stroke={accentColor} 
                    strokeWidth="10" 
                    fill="none" 
                    strokeDasharray="301.59"
                    animate={{ strokeDashoffset: 301.59 - (301.59 * currentScore) / 100 }}
                    transition={{ duration: 0.5 }}
                    strokeLinecap="round"
                    style={{ filter: `drop-shadow(0 0 8px ${accentColor})` }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-white">{Math.round(currentScore)}</span>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest mt-1">Trust</span>
                </div>
              </div>
              <div className="flex flex-col gap-5 flex-1 ml-8">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-neutral-400 uppercase tracking-widest">Human</span>
                    <span className="text-white font-mono font-bold">{Math.round(humanConfidence)}%</span>
                  </div>
                  <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <motion.div animate={{ width: `${humanConfidence}%` }} className="h-full bg-[#D7FF3F]" transition={{ duration: 0.5 }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-neutral-400 uppercase tracking-widest">Bot Risk</span>
                    <span className="text-[#E63946] font-mono font-bold">{Math.round(botRisk)}%</span>
                  </div>
                  <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <motion.div animate={{ width: `${botRisk}%` }} className="h-full bg-[#E63946]" transition={{ duration: 0.5 }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold tracking-widest text-[#D7FF3F] uppercase flex items-center gap-2 mb-4">
                <BrainCircuit className="w-4 h-4" /> AI Explanation
              </h4>
              <div className="bg-[#050505] border border-white/[0.05] rounded-[16px] p-5 text-sm text-[#A1A1AA] leading-relaxed min-h-[120px] shadow-inner">
                {REPLAY_EVENTS.slice().reverse().find(e => currentTime >= e.time)?.desc || "Monitoring session parameters..."}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white/[0.02] border border-white/[0.05] flex-1">
            <h3 className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-8">Event Timeline</h3>
            <div className="space-y-0 relative before:absolute before:inset-0 before:ml-[11px] before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-white/[0.1] before:to-transparent">
              {REPLAY_EVENTS.map((ev, i) => {
                const isActive = currentTime >= ev.time && (i === REPLAY_EVENTS.length - 1 || currentTime < REPLAY_EVENTS[i+1].time)
                const isPast = currentTime >= ev.time

                return (
                  <div key={i} className={`relative flex items-start gap-4 pb-8 last:pb-0 transition-opacity duration-300 ${!isPast ? 'opacity-30' : 'opacity-100'}`}>
                    <div className={`flex items-center justify-center w-6 h-6 rounded-full border-[3px] border-[#050505] z-10 shrink-0 transition-all duration-300 ${isActive ? 'scale-125 bg-white' : 'bg-neutral-600'}`} style={{ backgroundColor: isActive ? accentColor : isPast ? '#A1A1AA' : undefined }} />
                    <div className="flex flex-col pt-0.5">
                      <span className={`text-[10px] font-mono tracking-widest mb-1 ${isActive ? 'text-white' : 'text-neutral-500'}`}>{formatTime(ev.time)}</span>
                      <span className={`text-sm font-bold ${isActive ? 'text-white' : 'text-neutral-400'}`}>{ev.label}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
