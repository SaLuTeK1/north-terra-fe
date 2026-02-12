'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import React, { useEffect, useRef } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cardData } from '@/configs/db'

gsap.registerPlugin(ScrollTrigger)

const parseTitle = (title: string) => {
	// "1000+" -> { num: 1000, suffix: "+" }
	// "35" -> { num: 35, suffix: "" }
	const match = title.trim().match(/^([\d,]+)\s*([+%]?)$/)
	if (!match) return { num: 0, suffix: '' }

	const num = Number(match[1].replace(/,/g, '')) || 0
	const suffix = match[2] ?? ''
	return { num, suffix }
}

const formatNumber = (n: number) => {
	// 1000 -> "1,000"
	return Math.round(n).toLocaleString('en-US')
}

const OurCalculation = () => {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const titleRefs = useRef<(HTMLSpanElement | null)[]>([])

	useEffect(() => {
		if (!containerRef.current) return

		// Початково ставимо 0 (щоб не мигало старе значення)
		titleRefs.current.forEach((el, i) => {
			if (!el) return
			const { suffix } = parseTitle(cardData[i]?.title ?? '0')
			el.textContent = `0${suffix}`
		})

		const ctx = gsap.context(() => {
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: 'top 80%',
					once: true // анімація тільки 1 раз
				}
			})

			titleRefs.current.forEach((el, i) => {
				if (!el) return

				const { num, suffix } = parseTitle(cardData[i]?.title ?? '0')
				const counter = { value: 0 }

				// Додаємо кожен count-up у timeline, щоб вони запускались “пачкою”
				tl.to(
					counter,
					{
						value: num,
						duration: 1.2,
						ease: 'power2.out',
						onUpdate: () => {
							el.textContent = `${formatNumber(counter.value)}${suffix}`
						}
					},
					0 // всі стартують одночасно; хочеш по черзі — заміни на i * 0.12
				)
			})
		}, containerRef)

		return () => ctx.revert()
	}, [])

	return (
		<div
			id='about'
			ref={containerRef}
			className='mt-[100px] container flex flex-col gap-[75px]'
		>
			<div className='grid grid-cols-2 gap-5'>
				<div />
				<div className='flex flex-col gap-2'>
					<HaasGroteskText className='text-[55px]'>
						ABOUT NORTH TERRA
					</HaasGroteskText>
					<HaasGroteskText className='text-[22px]'>
						Delivering site-ready solutions with 30+ years of
						experience, supporting commercial, industrial, and
						residential projects across Toronto and the GTA with
						reliable execution.
					</HaasGroteskText>
				</div>
			</div>

			<div className='grid grid-cols-2 gap-5'>
				<div className='relative'>
					<Image
						src='/images/home.png'
						alt='Our Calculation'
						className='rounded-10'
						fill
						style={{ objectFit: 'cover' }}
					/>
				</div>

				<div className='grid grid-cols-2'>
					{cardData.map((item, idx) => (
						<div
							key={item.id}
							className='flex flex-col items-center justify-center gap-2.5 aspect-square border hover:bg-secondary-blue/25 transition-all duration-200 border-[#d8d8d8] rounded-[10px] p-4'
						>
							<HaasGroteskText className='text-[55px]'>
								<span
									ref={el => {
										titleRefs.current[idx] = el
									}}
								/>
							</HaasGroteskText>

							<HaasGroteskText className='text-[22px]'>
								{item.description}
							</HaasGroteskText>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default OurCalculation
