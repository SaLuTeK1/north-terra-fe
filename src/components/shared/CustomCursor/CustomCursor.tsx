'use client'

import gsap from 'gsap'
import { ArrowUpRight } from 'lucide-react'
import React, { useEffect, useRef } from 'react'

interface CursorFollowerProps {
	active: boolean
	containerRef: React.RefObject<HTMLDivElement>
}

export const CursorFollowerInsideSection: React.FC<CursorFollowerProps> = ({
	active,
	containerRef
}) => {
	const cursorRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const container = containerRef.current
		const cursor = cursorRef.current

		if (!container || !cursor) return

		const moveCursor = (e: MouseEvent) => {
			const rect = container.getBoundingClientRect()
			const x = e.clientX - rect.left
			const y = e.clientY - rect.top

			gsap.to(cursor, {
				x: x,
				y: y,
				duration: 0.3,
				ease: 'power3.out'
			})
		}

		if (active) {
			gsap.to(cursor, {
				scale: 1,
				opacity: 1,
				duration: 0.4,
				ease: 'power3.out'
			})
			container.addEventListener('mousemove', moveCursor)
		} else {
			gsap.to(cursor, {
				scale: 0.7,
				opacity: 0,
				duration: 0.4,
				ease: 'power3.inOut'
			})
			container.removeEventListener('mousemove', moveCursor)
		}

		return () => {
			container.removeEventListener('mousemove', moveCursor)
		}
	}, [active, containerRef])


	return (
		<div
			ref={cursorRef}
			className='absolute top-0 left-0 pointer-events-none opacity-0 z-50'
			style={{
				width: '129px',
				height: '129px',
				transform: 'translate(-50%, -50%)'
			}}
		>
			<div
				style={{
					width: '140px',
					height: '140px',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					background: 'rgba(104,134,184,0.6)'
				}}
				className='absolute rounded-full pointer-events-none'
			></div>
			<div className='relative inset-0 w-full h-full rounded-full gradient-bg flex items-center justify-end flex-col px-2 py-10 shadow-lg'>
				<span className='font-inter text-white text-[16px] leading-tight'>
					Watch <br /> What we do
				</span>
				<ArrowUpRight className='absolute top-6 right-6 w-5 h-5 text-white' />
			</div>
		</div>
	)
}
