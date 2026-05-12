import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const body = await req.json()
  
  // Simulated Processing Latency for psychological effect
  await new Promise(r => setTimeout(r, 400))
  
  return NextResponse.json({
    success: true,
    timestamp: Date.now(),
    sessionId: body.sessionId || 'unknown',
    data: {
      status: 'verified',
      action: body.action
    }
  })
}
