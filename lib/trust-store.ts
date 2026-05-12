import { create } from 'zustand'
import { SessionPhase, BehaviorEvent, ThreatEvent } from '@/types/events'

interface TrustState {
  trustScore: number
  sessionStatus: string
  humanConfidence: number
  botRisk: number
  threatLevel: string
  threatLogs: ThreatEvent[]
  isThreatActive: boolean
  sessionPhase: SessionPhase
  verificationRequired: boolean
  riskReason: string
  liveEvents: BehaviorEvent[]
  sessionReplay: BehaviorEvent[]
  currentSessionId: string

  // Actions
  triggerAnomaly: (message: string) => void
  triggerSuspiciousBehavior: (message: string) => void
  resolveThreats: () => void
  setTrustScore: (score: number) => void
  addLiveEvent: (event: BehaviorEvent) => void
}

const STORAGE_KEY = 'trust-shield-live-state'

const syncState = (state: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }
}

export const useTrustStore = create<TrustState>((set, get) => {
  if (typeof window !== 'undefined') {
    // 1. Storage Event Listener
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        set(JSON.parse(e.newValue))
      }
    })

    // 2. Polling Fallback (ensures same-browser-tab cross-updates don't miss anything)
    setInterval(() => {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Only update if there's a difference to avoid infinite render loops
        if (parsed.trustScore !== get().trustScore || parsed.liveEvents.length !== get().liveEvents.length) {
          set(parsed)
        }
      }
    }, 1000)
  }

  const setSync = (fn: any) => {
    set((state: any) => {
      const partial = typeof fn === 'function' ? fn(state) : fn
      const newState = { ...state, ...partial }
      syncState(newState)
      return partial
    })
  }

  return {
    trustScore: 96,
    sessionStatus: 'VERIFIED',
    humanConfidence: 98,
    botRisk: 2,
    threatLevel: 'LOW',
    threatLogs: [
      { id: '1', timestamp: Date.now(), message: 'Session verified via behavioral baseline.', severity: 'low' }
    ],
    isThreatActive: false,
    sessionPhase: 'trusted',
    verificationRequired: false,
    riskReason: '',
    liveEvents: [],
    sessionReplay: [],
    currentSessionId: crypto.randomUUID(),

    triggerAnomaly: (message: string) => setSync((state: TrustState) => ({
      trustScore: 42,
      sessionStatus: 'AT RISK',
      humanConfidence: 35,
      botRisk: 88,
      threatLevel: 'CRITICAL',
      isThreatActive: true,
      sessionPhase: 'critical',
      threatLogs: [
        { id: Date.now().toString(), timestamp: Date.now(), message, severity: 'high' },
        ...state.threatLogs
      ]
    })),

    triggerSuspiciousBehavior: (message: string) => {
      setSync((state: TrustState) => ({
        sessionPhase: 'suspicious',
        sessionStatus: 'VERIFYING',
        threatLevel: 'ELEVATED',
        verificationRequired: true,
        riskReason: message,
        humanConfidence: 65,
        botRisk: 35,
        threatLogs: [
          { id: Date.now().toString(), timestamp: Date.now(), message, severity: 'medium' },
          ...state.threatLogs
        ]
      }))

      // Animate score drop 92 -> 88 -> 81 -> 67
      setTimeout(() => setSync({ trustScore: 88, humanConfidence: 60, botRisk: 40 }), 600)
      setTimeout(() => setSync({ trustScore: 81, humanConfidence: 50, botRisk: 50 }), 1400)
      setTimeout(() => setSync({ trustScore: 67, humanConfidence: 45, botRisk: 65 }), 2500)
    },

    resolveThreats: () => setSync({
      trustScore: 96,
      sessionStatus: 'VERIFIED',
      humanConfidence: 98,
      botRisk: 2,
      threatLevel: 'LOW',
      isThreatActive: false,
      sessionPhase: 'trusted',
      verificationRequired: false,
      riskReason: ''
    }),

    setTrustScore: (score: number) => setSync((state: TrustState) => {
      let phase: SessionPhase = 'trusted'
      if (score < 50) phase = 'critical'
      else if (score < 75) phase = 'suspicious'
      else if (score < 90) phase = 'monitoring'

      return { trustScore: score, sessionPhase: phase }
    }),

    addLiveEvent: (event: BehaviorEvent) => setSync((state: TrustState) => {
      const newLiveEvents = [event, ...state.liveEvents].slice(0, 250) // MAX_EVENTS = 250
      const newSessionReplay = [event, ...state.sessionReplay].slice(0, 500) // MAX_REPLAY_POINTS = 500
      return { liveEvents: newLiveEvents, sessionReplay: newSessionReplay }
    })
  }
})
