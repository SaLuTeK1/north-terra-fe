import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';





gsap.registerPlugin(ScrollTrigger)

type UseGsapAccordionIntroOptions = {
	titleSelector?: string
	itemSelector?: string
	start?: string
	titleDuration?: number
	itemDuration?: number
	stagger?: number
	y?: number
	animateLines?: boolean
	topLineRef?: React.RefObject<HTMLElement | null>
	bottomLineRef?: React.RefObject<HTMLElement | null>
	lineDuration?: number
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
			const topLine = options.topLineRef?.current ?? null
			const bottomLine = options.bottomLineRef?.current ?? null
			const items = Array.from(
				containerRef.current?.querySelectorAll(
					options.itemSelector ?? '[data-slot="accordion-item"]'
				) ?? []
			) as HTMLElement[]

			if (!title && items.length === 0 && !topLine && !bottomLine) return

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: options.start ?? 'top 80%',
					toggleActions: 'play none none none'
				}
			})

			if (options.animateLines) {
				if (topLine) {
					gsap.set(topLine, { scaleY: 0, transformOrigin: 'top' })
				}
				if (bottomLine) {
					gsap.set(bottomLine, { scaleY: 0, transformOrigin: 'top' })
				}
			}

			if (title) {
				gsap.set(title, { autoAlpha: 0, y: options.y ?? 30 })
			}

			if (items.length > 0) {
				gsap.set(items, { autoAlpha: 0, y: options.y ?? 30 })
			}

			if (options.animateLines && topLine) {
				tl.to(topLine, {
					scaleY: 1,
					duration: options.lineDuration ?? 0.35,
					ease: 'power2.out'
				})
			}

			if (title) {
				tl.to(
					title,
					{
						autoAlpha: 1,
						y: 0,
						duration: options.titleDuration ?? 0.7,
						ease: 'power3.out'
					},
					options.animateLines && topLine ? '+=0.02' : 0
				)
			}

			if (options.animateLines && bottomLine) {
				tl.to(
					bottomLine,
					{
						scaleY: 1,
						duration: options.lineDuration ?? 0.35,
						ease: 'power2.out'
					},
					title ? '-=0.12' : 0
				)
			}

			if (items.length > 0) {
				tl.to(
					items,
					{
						autoAlpha: 1,
						y: 0,
						duration: options.itemDuration ?? 0.6,
						stagger: { each: options.stagger ?? 0.15, from: 0 },
						delay: 0.02,
						ease: 'power3.out'
					},
					options.animateLines && bottomLine
						? '-=0.06'
						: title
							? '-=0.15'
							: 0
				)
			}
		}, containerRef)

		return () => ctx.revert()
	}, [
		options.itemDuration,
		options.itemSelector,
		options.lineDuration,
		options.stagger,
		options.start,
		options.topLineRef,
		options.bottomLineRef,
		options.animateLines,
		options.titleDuration,
		options.titleSelector,
		options.y
	])

	return containerRef
}
