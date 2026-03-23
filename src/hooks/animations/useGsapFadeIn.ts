import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

export const useGsapFadeIn = (
	options: {
		duration?: number
		delay?: number
		y?: number
		ease?: string
		start?: string
		end?: string
	} = {}
) => {
	const ref = useRef<HTMLDivElement>(null)

	useLayoutEffect(() => {
		if (!ref.current) return

		const ctx = gsap.context(() => {
			gsap.fromTo(
				ref.current,
				{
					opacity: 0,
					y: options.y ?? 50
				},
				{
					opacity: 1,
					y: 0,
					duration: options.duration ?? 1,
					delay: options.delay ?? 0,
					ease: options.ease ?? 'power3.out',
					scrollTrigger: {
						trigger: ref.current,
						start: options.start ?? 'top 80%',
						end: options.end ?? 'bottom 20%',
						toggleActions: 'play none none none'
					}
				}
			)
		}, ref)

		return () => ctx.revert()
	}, [
		options.delay,
		options.duration,
		options.ease,
		options.end,
		options.start,
		options.y
	])

	return ref
}
