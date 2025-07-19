import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const useGsapFadeInStagger = (
	selector: string,
	options: {
		duration?: number
		y?: number
		stagger?: number
		start?: string
		end?: string
		ease?: string
	} = {}
) => {
	const containerRef = useRef<HTMLDivElement>(null)

	useLayoutEffect(() => {
		if (!containerRef.current) return

		const ctx = gsap.context(() => {
			gsap.fromTo(
				`${selector}`,
				{
					autoAlpha: 0,
					y: options.y ?? 50
				},
				{
					autoAlpha: 1,
					y: 0,
					duration: options.duration ?? 0.8,
					stagger: options.stagger ?? 0.2,
					ease: options.ease ?? 'power3.out',
					scrollTrigger: {
						trigger: containerRef.current,
						start: options.start ?? 'top 80%',
						end: options.end ?? 'bottom 20%',
						toggleActions: 'play none none none'
					}
				}
			)
		}, containerRef)

		return () => ctx.revert()
	}, [selector, options])

	return containerRef
}
