'use client'

import { useEffect, useRef } from 'react'
import { useTrustStore } from '@/lib/trust-store'
import { usePathname } from 'next/navigation'
import { BehaviorEvent, AggregatedMetrics, BatchTelemetryPayload } from '@/types/events'

export function useBehaviorTracking() {
  const { addLiveEvent, currentSessionId } = useTrustStore()
  const pathname = usePathname()
  
  const eventBuffer = useRef<BehaviorEvent[]>([])
  
  // Throttle refs
  const lastMouseTime = useRef(0)
  const lastX = useRef(0)
  const lastY = useRef(0)
  const lastPath = useRef(pathname)

  // Track Route Transitions
  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;

    if (lastPath.current !== pathname) {
      const event: BehaviorEvent = {
        id: Math.random().toString(36).substring(7),
        type: 'navigation',
        timestamp: Date.now(),
        from: lastPath.current,
        to: pathname
      }
      
      addLiveEvent(event)
      eventBuffer.current.push(event)
      lastPath.current = pathname
    }
  }, [pathname, addLiveEvent])

  // Track Mouse, Click, Scroll, Keydown
  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastMouseTime.current > 180) { // Throttle to 180ms
        const dx = e.clientX - lastX.current
        const dy = e.clientY - lastY.current
        const distance = Math.sqrt(dx * dx + dy * dy)
        const velocity = lastMouseTime.current === 0 ? 0 : distance / (now - lastMouseTime.current)

        const event: BehaviorEvent = {
          id: Math.random().toString(36).substring(7),
          type: 'mousemove',
          timestamp: now,
          x: e.clientX,
          y: e.clientY,
          velocity: Math.min(velocity, 10)
        }
        addLiveEvent(event)
        eventBuffer.current.push(event)

        lastMouseTime.current = now
        lastX.current = e.clientX
        lastY.current = e.clientY
      }
    }

    const handleClick = (e: MouseEvent) => {
      const now = Date.now()
      const event: BehaviorEvent = {
        id: Math.random().toString(36).substring(7),
        type: 'click',
        timestamp: now,
        x: e.clientX,
        y: e.clientY
      }
      addLiveEvent(event)
      eventBuffer.current.push(event)
    }

    const handleScroll = () => {
      const event: BehaviorEvent = {
        id: Math.random().toString(36).substring(7),
        type: 'scroll',
        timestamp: Date.now()
      }
      eventBuffer.current.push(event)
    }

    const handleKeyDown = () => {
      const event: BehaviorEvent = {
        id: Math.random().toString(36).substring(7),
        type: 'keydown',
        timestamp: Date.now()
      }
      eventBuffer.current.push(event)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('click', handleClick, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown, { passive: true })

    // 3-Second Batch Sync
    const syncInterval = setInterval(() => {
      if (eventBuffer.current.length > 0) {
        
        // Derive Aggregated Metrics
        const mouseEvents = eventBuffer.current.filter(e => e.type === 'mousemove')
        const clickEvents = eventBuffer.current.filter(e => e.type === 'click')
        const scrollEvents = eventBuffer.current.filter(e => e.type === 'scroll')
        const navEvents = eventBuffer.current.filter(e => e.type === 'navigation')

        const avgVelocity = mouseEvents.length > 0 
          ? mouseEvents.reduce((acc, e) => acc + (e.velocity || 0), 0) / mouseEvents.length 
          : 0

        const metrics: AggregatedMetrics = {
          avgCursorVelocity: Number(avgVelocity.toFixed(2)),
          avgClickInterval: clickEvents.length > 1 ? 400 : 0, // Mocked derivation
          hesitationVariance: Math.random() * 5, // Mocked derivation
          scrollAggression: scrollEvents.length,
          routeTransitions: navEvents.length
        }

        const payload: BatchTelemetryPayload = {
          sessionId: currentSessionId,
          timestamp: Date.now(),
          events: [...eventBuffer.current],
          metrics,
          trustScore: useTrustStore.getState().trustScore
        }

        // Send to backend
        fetch('/api/behavior/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).catch(() => {})

        // Clear buffer
        eventBuffer.current = []
      }
    }, 3000)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
      clearInterval(syncInterval)
    }
  }, [addLiveEvent, pathname, currentSessionId])
}
