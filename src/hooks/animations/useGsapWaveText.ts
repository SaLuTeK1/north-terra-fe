import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'

export const useGsapWaveText = (
	options: {
		duration?: number
		delay?: number
		y?: number
		stagger?: number
		ease?: string
		start?: string
		end?: string
	} = {}
) => {
	const textRef = useRef<HTMLDivElement>(null)

	useLayoutEffect(() => {
		if (!textRef.current) return

		const letters = textRef.current.querySelectorAll('span')

		const ctx = gsap.context(() => {
			gsap.fromTo(
				letters,
				{
					y: options.y ?? 40,
					opacity: 0
				},
				{
					y: 0,
					opacity: 1,
					duration: options.duration ?? 1,
					delay: options.delay ?? 0,
					ease: options.ease ?? 'power3.out',
					stagger: options.stagger ?? 0.05
				}
			)
		}, textRef)

		return () => ctx.revert()
	}, [
		options.delay,
		options.duration,
		options.ease,
		options.stagger,
		options.y
	])

	return textRef
}
