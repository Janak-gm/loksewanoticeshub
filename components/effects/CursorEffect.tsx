'use client'

import { useEffect } from 'react'

export function CursorEffect() {
  useEffect(() => {
    const isHover = matchMedia('(hover: hover)').matches
    if (!isHover) return

    let frame: number

    const card = document.querySelector('.hero-card') as HTMLElement
    if (card) {
      const onMove = (e: Event) => {
        const me = e as MouseEvent
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dx = (me.clientX - cx) / rect.width
          const dy = (me.clientY - cy) / rect.height
          card.style.transform = `perspective(800px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg)`
        })
      }
      const onLeave = () => {
        cancelAnimationFrame(frame)
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)'
      }
      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
    }

    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function onClick(e: Event) {
        const me = e as MouseEvent
        const el = me.currentTarget as HTMLElement
        const rect = el.getBoundingClientRect()
        const ripple = document.createElement('span')
        ripple.className = 'btn-ripple'
        const size = Math.max(rect.width, rect.height)
        ripple.style.width = ripple.style.height = `${size}px`
        ripple.style.left = `${me.clientX - rect.left - size / 2}px`
        ripple.style.top = `${me.clientY - rect.top - size / 2}px`
        el.appendChild(ripple)
        ripple.addEventListener('animationend', () => ripple.remove())
      })
    })
  }, [])

  return null
}
