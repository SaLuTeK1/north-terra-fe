import gsap from 'gsap'
import { useLayoutEffect, useRef } from 'react'
import { useState } from 'react'

export const useToggleCard = (isActive: boolean) => {
	const contentRef = useRef<HTMLDivElement>(null)
	const arrowRef = useRef<SVGSVGElement>(null)

	useLayoutEffect(() => {
		if (!contentRef.current || !arrowRef.current) return

		const el = contentRef.current
		const arrow = arrowRef.current

		if (isActive) {
			gsap.set(el, { height: 'auto', opacity: 1, paddingTop: 12 })
			const height = el.scrollHeight

			gsap.fromTo(
				el,
				{ height: 0, opacity: 0, paddingTop: 0 },
				{
					height,
					opacity: 1,
					paddingTop: 12,
					duration: 0.4,
					ease: 'power2.out',
					clearProps: 'height'
				}
			)

			gsap.to(arrow, {
				rotate: -45,
				duration: 0.3,
				ease: 'power2.out'
			})
		} else {
			gsap.to(el, {
				height: 0,
				opacity: 0,
				paddingTop: 0,
				duration: 0.3,
				ease: 'power2.in'
			})

			gsap.to(arrow, {
				rotate: 0,
				duration: 0.3,
				ease: 'power2.in'
			})
		}
	}, [isActive])

	return { contentRef, arrowRef }
}

export const useSingleToggle = <T extends string | number>(
	defaultId: T | null = null
) => {
	const [activeId, setActiveId] = useState<T | null>(defaultId)

	const toggle = (id: T) => {
		setActiveId(prev => (prev === id ? null : id))
	}

	const isActive = (id: T) => activeId === id

	return { activeId, toggle, isActive }
}
