export type SessionPhase = 'trusted' | 'monitoring' | 'suspicious' | 'critical'

export interface BehaviorEvent {
  id: string
  type: 'mousemove' | 'click' | 'keydown' | 'scroll' | 'navigation'
  timestamp: number
  x?: number
  y?: number
  velocity?: number
  from?: string
  to?: string
}

export interface AggregatedMetrics {
  avgCursorVelocity: number
  avgClickInterval: number
  hesitationVariance: number
  scrollAggression: number
  routeTransitions: number
}

export interface BatchTelemetryPayload {
  sessionId: string
  timestamp: number
  events: BehaviorEvent[]
  metrics: AggregatedMetrics
  trustScore: number
}

export interface ThreatEvent {
  id: string
  timestamp: number
  message: string
  severity: 'low' | 'medium' | 'high'
}

export interface TrustUpdate {
  trustScore: number
  sessionPhase: SessionPhase
  humanConfidence: number
  botRisk: number
}

export interface ReplayEvent extends BehaviorEvent {}

export interface VerificationEvent {
  sessionId: string
  timestamp: number
  action: string
  status: 'pending' | 'success' | 'failed'
}

export interface ApiResponse<T = any> {
  success: boolean
  timestamp: number
  sessionId: string
  data: T
}
