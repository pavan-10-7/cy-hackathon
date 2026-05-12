import { create } from 'zustand'

export type SessionPhase = 'trusted' | 'monitoring' | 'suspicious' | 'critical'

interface ThreatLog {
  id: string
  timestamp: Date
  message: string
  severity: 'low' | 'medium' | 'high'
}

interface TrustState {
  trustScore: number
  sessionStatus: string
  humanConfidence: number
  botRisk: number
  threatLevel: string
  threatLogs: ThreatLog[]
  isThreatActive: boolean
  sessionPhase: SessionPhase

  // Actions
  triggerAnomaly: (message: string) => void
  resolveThreats: () => void
  setTrustScore: (score: number) => void
}

export const useTrustStore = create<TrustState>((set) => ({
  trustScore: 96,
  sessionStatus: 'VERIFIED',
  humanConfidence: 98,
  botRisk: 2,
  threatLevel: 'LOW',
  threatLogs: [
    { id: '1', timestamp: new Date(), message: 'Session verified via behavioral baseline.', severity: 'low' }
  ],
  isThreatActive: false,
  sessionPhase: 'trusted',

  triggerAnomaly: (message: string) => set((state) => ({
    trustScore: 42,
    sessionStatus: 'AT RISK',
    humanConfidence: 35,
    botRisk: 88,
    threatLevel: 'CRITICAL',
    isThreatActive: true,
    sessionPhase: 'critical',
    threatLogs: [
      { id: Date.now().toString(), timestamp: new Date(), message, severity: 'high' },
      ...state.threatLogs
    ]
  })),

  resolveThreats: () => set({
    trustScore: 92,
    sessionStatus: 'VERIFIED',
    humanConfidence: 94,
    botRisk: 6,
    threatLevel: 'LOW',
    isThreatActive: false,
    sessionPhase: 'trusted'
  }),

  setTrustScore: (score: number) => set((state) => {
    let phase: SessionPhase = 'trusted'
    if (score < 50) phase = 'critical'
    else if (score < 75) phase = 'suspicious'
    else if (score < 90) phase = 'monitoring'

    return { trustScore: score, sessionPhase: phase }
  })
}))
