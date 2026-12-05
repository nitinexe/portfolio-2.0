
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const outline = outlineRef.current

    let mouseX = 0
    let mouseY = 0
    let outlineX = 0
    let outlineY = 0
    let animationFrame

    const handleMouseMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }

    const handleMouseOver = (event) => {
      const target = event.target.closest('a, button, [role="button"]')

      outline.classList.toggle('cursor-hover', Boolean(target))
      dot.classList.toggle('cursor-hover', Boolean(target))
    }

    const animate = () => {
      outlineX += (mouseX - outlineX) * 0.14
      outlineY += (mouseY - outlineY) * 0.14

      outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`

      animationFrame = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)

    animationFrame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <>
      <div ref={outlineRef} className="custom-cursor-outline" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </>
  )
}
