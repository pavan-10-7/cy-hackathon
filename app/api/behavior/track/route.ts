import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const body = await req.json()
  
  // Minimal network latency simulation
  await new Promise(r => setTimeout(r, 50))
  
  return NextResponse.json({
    success: true,
    timestamp: Date.now(),
    sessionId: body.sessionId || 'unknown',
    data: {
      message: 'Telemetry batch received',
      eventCount: body.events?.length || 0,
      metrics: body.metrics
    }
  })
}
