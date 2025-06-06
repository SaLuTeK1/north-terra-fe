'use client'

import gsap from 'gsap'
// імпорт ScrollSmoother з локального або кастомного місця
import ScrollSmoother from 'gsap/ScrollSmoother'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

export default function SmoothScrollLayout({
	children
}: {
	children: React.ReactNode
}) {
	useEffect(() => {
		if (typeof window !== 'undefined') {
			ScrollSmoother.create({
				wrapper: '#smooth-wrapper',
				content: '#smooth-content',
				smooth: 1.1,
				effects: true
			})
		}
	}, [])

	return (
		<div id='smooth-wrapper'>
			<div id='smooth-content'>{children}</div>
		</div>
	)
}
