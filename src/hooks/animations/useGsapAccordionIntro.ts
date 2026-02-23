import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

type UseGsapAccordionIntroOptions = {
	titleSelector?: string
	itemSelector?: string
	start?: string
	titleDuration?: number
	itemDuration?: number
	stagger?: number
	y?: number
}

export const useGsapAccordionIntro = (
	options: UseGsapAccordionIntroOptions = {}
) => {
	const containerRef = useRef<HTMLDivElement>(null)

	useLayoutEffect(() => {
		if (!containerRef.current) return

		const ctx = gsap.context(() => {
			const title = options.titleSelector
				? containerRef.current?.querySelector(options.titleSelector)
				: null
			const items = Array.from(
				containerRef.current?.querySelectorAll(
					options.itemSelector ?? '[data-slot="accordion-item"]'
				) ?? []
			) as HTMLElement[]

			if (!title && items.length === 0) return

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: options.start ?? 'top 80%',
					toggleActions: 'play none none none'
				}
			})

			if (title) {
				tl.fromTo(
					title,
					{ autoAlpha: 0, y: options.y ?? 30 },
					{
						autoAlpha: 1,
						y: 0,
						duration: options.titleDuration ?? 0.7,
						ease: 'power3.out'
					}
				)
			}

			if (items.length > 0) {
				tl.fromTo(
					items,
					{ autoAlpha: 0, y: options.y ?? 30 },
					{
						autoAlpha: 1,
						y: 0,
						duration: options.itemDuration ?? 0.6,
						stagger: options.stagger ?? 0.15,
						ease: 'power3.out'
					},
					title ? '-=0.15' : 0
				)
			}
		}, containerRef)

		return () => ctx.revert()
	}, [
		options.itemDuration,
		options.itemSelector,
		options.stagger,
		options.start,
		options.titleDuration,
		options.titleSelector,
		options.y
	])

	return containerRef
}
