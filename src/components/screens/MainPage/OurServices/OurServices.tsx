'use client'

import { gsap } from 'gsap'
import Image from 'next/image'
import React, { useLayoutEffect, useRef, useState } from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'
import { useGsapAccordionIntro } from '@/hooks/animations/useGsapAccordionIntro'

import WhiteUnfilledLogo from '@/assets/icons/WhiteUnfilledLogo'

import { ourServices } from '@/configs/db'

const OurServices = () => {
	const topLineRef = useRef<HTMLDivElement | null>(null)
	const bottomLineRef = useRef<HTMLDivElement | null>(null)
	const containerRef = useGsapAccordionIntro({
		titleSelector: '.our-services-title',
		animateLines: true,
		topLineRef,
		bottomLineRef
	})
	const [openItems, setOpenItems] = useState<string[]>([])
	const [settlingImageId, setSettlingImageId] = useState<string | null>(null)
	const [hoverPreview, setHoverPreview] = useState<{
		id: string
		image: string
		title: string
	} | null>(null)
	const floatingPreviewRef = useRef<HTMLDivElement | null>(null)
	const imageSlotRefs = useRef<Record<string, HTMLDivElement | null>>({})
	const pendingSettleIdRef = useRef<string | null>(null)
	const quickXRef = useRef<((value: number) => gsap.core.Tween) | null>(null)
	const quickYRef = useRef<((value: number) => gsap.core.Tween) | null>(null)
	const previewTweenRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(
		null
	)

	const previewSize = 220

	const canUseHoverPreview = () => {
		if (typeof window === 'undefined') return false
		return window.matchMedia('(min-width: 768px) and (hover: hover)')
			.matches
	}

	const movePreviewToCursor = (clientX: number, clientY: number) => {
		if (
			!quickXRef.current ||
			!quickYRef.current ||
			typeof window === 'undefined'
		)
			return

		const offsetX = 24
		const offsetY = 24
		const maxX = Math.max(0, window.innerWidth - previewSize - 16)
		const maxY = Math.max(0, window.innerHeight - previewSize - 16)
		const x = Math.min(Math.max(16, clientX + offsetX), maxX)
		const y = Math.min(Math.max(16, clientY + offsetY), maxY)

		quickXRef.current(x)
		quickYRef.current(y)
	}

	const showHoverPreview = (
		service: { id: string | number; image: string; title: string },
		clientX: number,
		clientY: number
	) => {
		if (!canUseHoverPreview()) return

		const id = String(service.id)
		if (openItems.includes(id)) return

		const previewEl = floatingPreviewRef.current
		setHoverPreview({ id, image: service.image, title: service.title })

		if (!previewEl) return

		previewTweenRef.current?.kill()
		gsap.set(previewEl, { width: previewSize, height: previewSize })
		movePreviewToCursor(clientX, clientY)
		previewTweenRef.current = gsap.to(previewEl, {
			autoAlpha: 1,
			scale: 1,
			duration: 0.18,
			ease: 'power2.out'
		})
	}

	const hideHoverPreview = () => {
		const previewEl = floatingPreviewRef.current
		if (!previewEl) return

		previewTweenRef.current?.kill()
		previewTweenRef.current = gsap.to(previewEl, {
			autoAlpha: 0,
			scale: 0.98,
			duration: 0.16,
			ease: 'power2.out'
		})
	}

	const handleAccordionValueChange = (nextValues: string[]) => {
		const newlyOpenedId = nextValues.find(id => !openItems.includes(id))
		if (newlyOpenedId && hoverPreview?.id === newlyOpenedId) {
			pendingSettleIdRef.current = newlyOpenedId
			setSettlingImageId(newlyOpenedId)
		}
		setOpenItems(nextValues)
	}

	useLayoutEffect(() => {
		const previewEl = floatingPreviewRef.current
		if (!previewEl) return

		gsap.set(previewEl, {
			autoAlpha: 0,
			scale: 0.98,
			x: 0,
			y: 0,
			width: previewSize,
			height: previewSize
		})

		quickXRef.current = gsap.quickTo(previewEl, 'x', {
			duration: 0.22,
			ease: 'power3.out'
		})
		quickYRef.current = gsap.quickTo(previewEl, 'y', {
			duration: 0.22,
			ease: 'power3.out'
		})

		return () => {
			previewTweenRef.current?.kill()
		}
	}, [])

	useLayoutEffect(() => {
		const settleId = pendingSettleIdRef.current
		if (!settleId || hoverPreview?.id !== settleId) return

		const raf = requestAnimationFrame(() => {
			const previewEl = floatingPreviewRef.current
			const slotEl = imageSlotRefs.current[settleId]
			if (!previewEl || !slotEl) {
				pendingSettleIdRef.current = null
				setSettlingImageId(null)
				hideHoverPreview()
				return
			}

			const rect = slotEl.getBoundingClientRect()
			previewTweenRef.current?.kill()

			const tl = gsap.timeline({
				onComplete: () => {
					pendingSettleIdRef.current = null
					setSettlingImageId(null)
					gsap.set(previewEl, {
						autoAlpha: 0,
						scale: 0.98,
						width: previewSize,
						height: previewSize
					})
				}
			})

			tl.to(previewEl, {
				x: rect.left,
				y: rect.top,
				width: rect.width,
				height: rect.height,
				autoAlpha: 1,
				scale: 1,
				duration: 0.35,
				ease: 'power2.inOut'
			})
			tl.to(
				previewEl,
				{
					autoAlpha: 0,
					duration: 0.12,
					ease: 'power1.out'
				},
				'-=0.05'
			)

			previewTweenRef.current = tl
		})

		return () => cancelAnimationFrame(raf)
	}, [openItems, hoverPreview])

	return (
		<div
			id={'services'}
			ref={containerRef}
			className={
				'mx-[20px] relative lg:mx-auto flex flex-col  my-[50px] md:my-[100px] max-w-[1380px] '
			}
		>
			<div
				ref={topLineRef}
				className={
					'hidden lg:block absolute left-[415px] -top-[75px] w-[3px] h-[70px] bg-secondary-blue/25'
				}
			/>
			<div
				ref={bottomLineRef}
				className={
					'hidden lg:block absolute left-[415px] top-[90px] w-[3px] h-[60px] bg-secondary-blue/25'
				}
			/>
			<span className='our-services-title lg:text-[55px] font-grotesk text-[40px] uppercase mb-6 md:mb-[50px] md:pl-[232px]'>
				Our Services
			</span>

			<section className=' w-full'>
				{/* Desktop grid */}
				<Accordion
					type='multiple'
					className='w-full'
					value={openItems}
					onValueChange={handleAccordionValueChange}
				>
					{ourServices.map(service => (
						<AccordionItem
							key={service.id}
							value={String(service.id)}
						>
							<AccordionTrigger
								className='flex flex-row items-center '
								onMouseEnter={event =>
									showHoverPreview(
										service,
										event.clientX,
										event.clientY
									)
								}
								onMouseMove={event =>
									movePreviewToCursor(
										event.clientX,
										event.clientY
									)
								}
								onMouseLeave={() => {
									if (!pendingSettleIdRef.current) {
										hideHoverPreview()
									}
								}}
							>
								<div className='flex flex-row items-center gap-4 md:gap-0 '>
									<span className='text-main-blue font-grotesk md:w-[200px] text-[22px] md:text-[40px]'>
										0{service.id}
									</span>
									<span className='font-grotesk text-[18px] leading-[21px] md:text-[40px] md:leading-[46px]'>
										{service.title}
									</span>
								</div>
							</AccordionTrigger>
							<AccordionContent className='flex flex-col relative lg:flex-row items-end lg:items-start px-5'>
								<WhiteUnfilledLogo
									className={'hidden lg:block absolute bottom-5 left-5'}
								/>
								<span
									dangerouslySetInnerHTML={{
										__html: service.description
									}}
									className='lg:pr-8 font-grotesk md:md:w-[65%] text-[14px] text-maingrey md:text-[22px]'
								/>
								<div
									ref={el => {
										imageSlotRefs.current[
											String(service.id)
										] = el
									}}
									className={
										'mt-5 lg:mt-0 relative rounded-10 overflow-hidden aspect-[169/120] lg:aspect-square w-full lg:w-[300px]'
									}
								>
									<Image
										src={service.image}
										alt={service.title}
										fill
										className={`object-cover transition-opacity duration-200 ${
											settlingImageId ===
											String(service.id)
												? 'opacity-0'
												: 'opacity-100'
										}`}
									/>
								</div>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</section>

			<div
				ref={floatingPreviewRef}
				className='pointer-events-none fixed left-0 top-0 z-[60] hidden md:block overflow-hidden rounded-[10px] shadow-[0_16px_48px_rgba(0,0,0,0.18)]'
			>
				<div className='relative h-full w-full bg-white'>
					{hoverPreview && (
						<Image
							key={hoverPreview.id + hoverPreview.image}
							src={hoverPreview.image}
							alt={hoverPreview.title}
							fill
							className='object-cover'
							sizes='220px'
						/>
					)}
				</div>
			</div>
		</div>
	)
}

export default OurServices
