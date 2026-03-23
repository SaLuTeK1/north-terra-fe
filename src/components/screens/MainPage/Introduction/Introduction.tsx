'use client';

import { gsap } from 'gsap';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';



import { Button } from '@/components/ui/button';



import PenIcon from '@/assets/icons/PenIcon';





const homeImages = [
	'/images/home-v2.jpg',
	'/images/intro-2.jpg',
	'/images/intro-3.jpg'
]

const Introduction = () => {
	const [activeIndex, setActiveIndex] = useState(0)
	const router = useRouter()
	const rootRef = useRef<HTMLDivElement | null>(null)
	const textOverlayRef = useRef<HTMLDivElement | null>(null)
	const buttonRef = useRef<HTMLButtonElement | null>(null)
	const textBlockRefs = useRef<(HTMLDivElement | HTMLSpanElement | null)[]>([])

	const showPrev = () => {
		setActiveIndex(prev => (prev - 1 + homeImages.length) % homeImages.length)
	}

	const showNext = () => {
		setActiveIndex(prev => (prev + 1) % homeImages.length)
	}

	useEffect(() => {
		const intervalId = window.setInterval(() => {
			setActiveIndex(prev => (prev + 1) % homeImages.length)
		}, 10000)

		return () => window.clearInterval(intervalId)
	}, [])

	useLayoutEffect(() => {
		if (!rootRef.current) return
		if (typeof window !== 'undefined') {
			const prefersReducedMotion = window.matchMedia(
				'(prefers-reduced-motion: reduce)'
			).matches
			if (prefersReducedMotion) return
		}

		const ctx = gsap.context(() => {
			const items = textBlockRefs.current.filter(
				(el): el is HTMLDivElement | HTMLSpanElement => Boolean(el)
			)
			if (!items.length) return

			gsap.set(textOverlayRef.current, { autoAlpha: 1 })
			gsap.set(items, { autoAlpha: 0, y: 28 })
			gsap.set(buttonRef.current, { autoAlpha: 0, y: 28 })

			const tl = gsap.timeline({ delay: 0.15 })

			tl.to(items, {
				autoAlpha: 1,
				y: 0,
				duration: 0.4,
				stagger: 0.12,
				ease: 'power3.out'
			})

			if (buttonRef.current) {
				tl.to(
					buttonRef.current,
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.2,
						ease: 'power3.out'
					},
					'>'
				)
			}
		}, rootRef)

		return () => ctx.revert()
	}, [])

	return (
		<div ref={rootRef} className={'relative'}>
			<div className='w-full h-screen  relative overflow-hidden'>
				{/* Текст поверх відео */}
				<div
					ref={textOverlayRef}
					className="absolute z-10 top-[40%] -translate-y-1/2 lg:top-[200px] lg:translate-y-0 w-full"
				>
					<div className={'container'}>
						<div className='text-white h-full items-center md:items-start flex flex-col justify-center'>
							<div
								ref={el => {
									textBlockRefs.current[0] = el
								}}
								className={'flex gap-1 items-center'}
							>
								<span className={'text-[22px]'}>Toronto</span>
								<svg
									width='18'
									height='19'
									viewBox='0 0 18 19'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'
								>
									<line
										x1='7.466'
										y1='0.181223'
										x2='0.466003'
										y2='18.1812'
										stroke='#4582EE'
									/>
									<line
										x1='12.466'
										y1='0.181223'
										x2='5.466'
										y2='18.1812'
										stroke='#4582EE'
										strokeOpacity='0.7'
									/>
									<line
										x1='17.466'
										y1='0.181223'
										x2='10.466'
										y2='18.1812'
										stroke='#4582EE'
										strokeOpacity='0.1'
									/>
								</svg>

								<span className={'text-[22px]'}>
									Great Toronto Area
								</span>
							</div>
							<div
								ref={el => {
									textBlockRefs.current[1] = el
								}}
								className={'flex gap-1 mt-1 items-center'}
							>
								<span className={'text-[22px]'}>
									Commercial
								</span>
								<svg
									width='22'
									height='28'
									viewBox='0 0 22 28'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'
								>
									<path
										d='M6.22656 22.2266C5.15365 22.2266 4.22917 22.0312 3.45313 21.6406C2.68229 21.25 2.08854 20.7187 1.67188 20.0469C1.25521 19.3698 1.04688 18.6042 1.04688 17.75C1.04688 17.099 1.18229 16.5208 1.45313 16.0156C1.72396 15.5052 2.10156 15.0339 2.58594 14.6016C3.07031 14.1693 3.63021 13.7344 4.26563 13.2969L6.84375 11.4766C7.28125 11.1901 7.6224 10.888 7.86719 10.5703C8.11198 10.2474 8.23438 9.84896 8.23438 9.375C8.23438 9 8.07292 8.64063 7.75 8.29688C7.42708 7.95313 6.99479 7.78125 6.45313 7.78125C6.07813 7.78125 5.7474 7.8724 5.46094 8.05469C5.17969 8.23698 4.95833 8.47135 4.79688 8.75781C4.64063 9.03906 4.5625 9.33594 4.5625 9.64844C4.5625 10.013 4.66146 10.3802 4.85938 10.75C5.0625 11.1198 5.32292 11.5026 5.64063 11.8984C5.95833 12.2891 6.29167 12.6953 6.64063 13.1172L14.0703 22H11.4297L5.28125 14.7734C4.76563 14.1641 4.28646 13.5911 3.84375 13.0547C3.40104 12.513 3.04167 11.9661 2.76563 11.4141C2.49479 10.8568 2.35938 10.2552 2.35938 9.60937C2.35938 8.875 2.52604 8.22396 2.85938 7.65625C3.19792 7.08333 3.66927 6.63542 4.27344 6.3125C4.8776 5.98958 5.58594 5.82812 6.39844 5.82812C7.22135 5.82812 7.92708 5.98958 8.51563 6.3125C9.10938 6.63021 9.5651 7.05469 9.88281 7.58594C10.2057 8.11198 10.3672 8.6875 10.3672 9.3125C10.3672 10.0729 10.1771 10.7448 9.79688 11.3281C9.42188 11.9062 8.90365 12.4375 8.24219 12.9219L5.03125 15.2891C4.40625 15.7474 3.97135 16.2005 3.72656 16.6484C3.48698 17.0911 3.36719 17.4375 3.36719 17.6875C3.36719 18.1458 3.48438 18.5703 3.71875 18.9609C3.95833 19.3516 4.29167 19.6641 4.71875 19.8984C5.15104 20.1328 5.65625 20.25 6.23438 20.25C6.82813 20.25 7.40625 20.1224 7.96875 19.8672C8.53646 19.6068 9.04948 19.2344 9.50781 18.75C9.97135 18.2656 10.3385 17.6849 10.6094 17.0078C10.8802 16.3307 11.0156 15.5729 11.0156 14.7344H13.125C13.125 15.7656 13.0078 16.638 12.7734 17.3516C12.5391 18.0599 12.2552 18.638 11.9219 19.0859C11.5938 19.5286 11.2839 19.875 10.9922 20.125C10.8984 20.2083 10.8099 20.2917 10.7266 20.375C10.6432 20.4583 10.5547 20.5417 10.4609 20.625C9.91927 21.1719 9.26302 21.5755 8.49219 21.8359C7.72656 22.0964 6.97135 22.2266 6.22656 22.2266Z'
										fill='#4582EE'
									/>
									<path
										d='M13.5737 22.2266C12.5008 22.2266 11.5763 22.0312 10.8003 21.6406C10.0295 21.25 9.43571 20.7187 9.01904 20.0469C8.60238 19.3698 8.39404 18.6042 8.39404 17.75C8.39404 17.099 8.52946 16.5208 8.80029 16.0156C9.07113 15.5052 9.44873 15.0339 9.93311 14.6016C10.4175 14.1693 10.9774 13.7344 11.6128 13.2969L14.1909 11.4766C14.6284 11.1901 14.9696 10.888 15.2144 10.5703C15.4591 10.2474 15.5815 9.84896 15.5815 9.375C15.5815 9 15.4201 8.64063 15.0972 8.29688C14.7743 7.95313 14.342 7.78125 13.8003 7.78125C13.4253 7.78125 13.0946 7.8724 12.8081 8.05469C12.5269 8.23698 12.3055 8.47135 12.144 8.75781C11.9878 9.03906 11.9097 9.33594 11.9097 9.64844C11.9097 10.013 12.0086 10.3802 12.2065 10.75C12.4097 11.1198 12.6701 11.5026 12.9878 11.8984C13.3055 12.2891 13.6388 12.6953 13.9878 13.1172L21.4175 22H18.7769L12.6284 14.7734C12.1128 14.1641 11.6336 13.5911 11.1909 13.0547C10.7482 12.513 10.3888 11.9661 10.1128 11.4141C9.84196 10.8568 9.70654 10.2552 9.70654 9.60937C9.70654 8.875 9.87321 8.22396 10.2065 7.65625C10.5451 7.08333 11.0164 6.63542 11.6206 6.3125C12.2248 5.98958 12.9331 5.82812 13.7456 5.82812C14.5685 5.82812 15.2743 5.98958 15.8628 6.3125C16.4565 6.63021 16.9123 7.05469 17.23 7.58594C17.5529 8.11198 17.7144 8.6875 17.7144 9.3125C17.7144 10.0729 17.5243 10.7448 17.144 11.3281C16.769 11.9062 16.2508 12.4375 15.5894 12.9219L12.3784 15.2891C11.7534 15.7474 11.3185 16.2005 11.0737 16.6484C10.8341 17.0911 10.7144 17.4375 10.7144 17.6875C10.7144 18.1458 10.8315 18.5703 11.0659 18.9609C11.3055 19.3516 11.6388 19.6641 12.0659 19.8984C12.4982 20.1328 13.0034 20.25 13.5815 20.25C14.1753 20.25 14.7534 20.1224 15.3159 19.8672C15.8836 19.6068 16.3966 19.2344 16.855 18.75C17.3185 18.2656 17.6857 17.6849 17.9565 17.0078C18.2274 16.3307 18.3628 15.5729 18.3628 14.7344H20.4722C20.4722 15.7656 20.355 16.638 20.1206 17.3516C19.8862 18.0599 19.6024 18.638 19.269 19.0859C18.9409 19.5286 18.631 19.875 18.3394 20.125C18.2456 20.2083 18.1571 20.2917 18.0737 20.375C17.9904 20.4583 17.9019 20.5417 17.8081 20.625C17.2664 21.1719 16.6102 21.5755 15.8394 21.8359C15.0737 22.0964 14.3185 22.2266 13.5737 22.2266Z'
										fill='#4582EE'
										fillOpacity='0.1'
									/>
									<path
										d='M10.4307 22.2266C9.35775 22.2266 8.43327 22.0312 7.65723 21.6406C6.88639 21.25 6.29264 20.7187 5.87598 20.0469C5.45931 19.3698 5.25098 18.6042 5.25098 17.75C5.25098 17.099 5.38639 16.5208 5.65723 16.0156C5.92806 15.5052 6.30566 15.0339 6.79004 14.6016C7.27441 14.1693 7.83431 13.7344 8.46973 13.2969L11.0479 11.4766C11.4854 11.1901 11.8265 10.888 12.0713 10.5703C12.3161 10.2474 12.4385 9.84896 12.4385 9.375C12.4385 9 12.277 8.64063 11.9541 8.29688C11.6312 7.95313 11.1989 7.78125 10.6572 7.78125C10.2822 7.78125 9.9515 7.8724 9.66504 8.05469C9.38379 8.23698 9.16243 8.47135 9.00098 8.75781C8.84473 9.03906 8.7666 9.33594 8.7666 9.64844C8.7666 10.013 8.86556 10.3802 9.06348 10.75C9.2666 11.1198 9.52702 11.5026 9.84473 11.8984C10.1624 12.2891 10.4958 12.6953 10.8447 13.1172L18.2744 22H15.6338L9.48535 14.7734C8.96973 14.1641 8.49056 13.5911 8.04785 13.0547C7.60514 12.513 7.24577 11.9661 6.96973 11.4141C6.69889 10.8568 6.56348 10.2552 6.56348 9.60937C6.56348 8.875 6.73014 8.22396 7.06348 7.65625C7.40202 7.08333 7.87337 6.63542 8.47754 6.3125C9.08171 5.98958 9.79004 5.82812 10.6025 5.82812C11.4255 5.82812 12.1312 5.98958 12.7197 6.3125C13.3135 6.63021 13.7692 7.05469 14.0869 7.58594C14.4098 8.11198 14.5713 8.6875 14.5713 9.3125C14.5713 10.0729 14.3812 10.7448 14.001 11.3281C13.626 11.9062 13.1077 12.4375 12.4463 12.9219L9.23535 15.2891C8.61035 15.7474 8.17546 16.2005 7.93066 16.6484C7.69108 17.0911 7.57129 17.4375 7.57129 17.6875C7.57129 18.1458 7.68848 18.5703 7.92285 18.9609C8.16244 19.3516 8.49577 19.6641 8.92285 19.8984C9.35514 20.1328 9.86035 20.25 10.4385 20.25C11.0322 20.25 11.6104 20.1224 12.1729 19.8672C12.7406 19.6068 13.2536 19.2344 13.7119 18.75C14.1755 18.2656 14.5426 17.6849 14.8135 17.0078C15.0843 16.3307 15.2197 15.5729 15.2197 14.7344H17.3291C17.3291 15.7656 17.2119 16.638 16.9775 17.3516C16.7432 18.0599 16.4593 18.638 16.126 19.0859C15.7979 19.5286 15.488 19.875 15.1963 20.125C15.1025 20.2083 15.014 20.2917 14.9307 20.375C14.8473 20.4583 14.7588 20.5417 14.665 20.625C14.1234 21.1719 13.4671 21.5755 12.6963 21.8359C11.9307 22.0964 11.1755 22.2266 10.4307 22.2266Z'
										fill='#4582EE'
										fillOpacity='0.5'
									/>
								</svg>

								<span className={'text-[22px]'}>
									Residential Work
								</span>
							</div>
							<span
								ref={el => {
									textBlockRefs.current[2] = el
								}}
								className='mt-4 font-grotesk2! text-center lg:text-start text-[32px] leading-[36px] lg:text-[64px] lg:leading-[80px] w-full '
							>
								Excavation, Grading & <br/> Remediation Services for{' '}
								<br className={'hidden md:flex'}/>
								All Scales of Development
							</span>
							<Button
								ref={buttonRef}
								onClick={() => {
									router.push('/lets-talk')
								}}
								size={'none'}
								className={'mt-6 md:mt-[50px] w-full lg:w-auto text-white bg-[#CED4DA]/40 py-3.5 px-[78px] gap-7'}
							>
								<span
									className={
										'text-[36px] leading-[41px] h-fit!'
									}
								>
									Let&#39;s Talk
								</span>
								<span className={'text-white'}>
									<PenIcon size={40} />
								</span>
							</Button>
						</div>
					</div>
				</div>
				{/* Відео */}
				<div className='relative h-screen  w-full'>
					{homeImages.map((imageSrc, index) => (
						<Image
							key={imageSrc}
							src={imageSrc}
							alt={`intro ${index + 1}`}
							fill
							priority={index === 0}
							className={`w-full h-full object-cover transition-opacity duration-700 ${
								index === activeIndex
									? 'opacity-100'
									: 'opacity-0'
							}`}
						/>
					))}
				</div>

				<div className='absolute bottom-5 left-4 right-4 z-20 flex items-center justify-between md:bottom-8 md:left-8 md:right-8'>
					<button
						type='button'
						onClick={showPrev}
						aria-label='Previous slide'
						className='flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/45'
					>
						<svg
							width='18'
							height='18'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
						>
							<path
								d='M15 6L9 12L15 18'
								stroke='currentColor'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
							/>
						</svg>
					</button>

					<button
						type='button'
						onClick={showNext}
						aria-label='Next slide'
						className='flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/45'
					>
						<svg
							width='18'
							height='18'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
						>
							<path
								d='M9 6L15 12L9 18'
								stroke='currentColor'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
							/>
						</svg>
					</button>
				</div>
			</div>
		</div>
	)
}

export default Introduction
