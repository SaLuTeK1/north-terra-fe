'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import React, { useLayoutEffect, useRef, useState } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cardData } from '@/configs/db'
import { cn } from '@/lib/utils'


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
	const defaultDesktopPreview = '/images/OurCalculation/desktop-1.jpg'
	const containerRef = useRef<HTMLDivElement | null>(null)
	const desktopTitleRefs = useRef<(HTMLSpanElement | null)[]>([])
	const mobileTitleRefs = useRef<(HTMLSpanElement | null)[]>([])
	const desktopPreviewRef = useRef<HTMLDivElement | null>(null)
	const desktopPreviewAnimationRef = useRef<gsap.core.Timeline | null>(null)
	const desktopPreviewImageRef = useRef(defaultDesktopPreview)
	const [desktopPreviewImage, setDesktopPreviewImage] = useState(
		defaultDesktopPreview
	)
	const [hoveredDesktopCardIdx, setHoveredDesktopCardIdx] = useState<
		number | null
	>(null)

	const topLineRef = useRef<HTMLDivElement | null>(null)
	const bottomLineRef = useRef<HTMLDivElement | null>(null)
	const headingRef = useRef<HTMLDivElement | null>(null)
	const infoRef = useRef<HTMLDivElement | null>(null)
	const desktopCardsRef = useRef<HTMLDivElement | null>(null)
	const svgPathRef = useRef<SVGPathElement | null>(null)

	const changeDesktopPreviewImage = (nextImage: string) => {
		if (desktopPreviewImageRef.current === nextImage) return

		const previewEl = desktopPreviewRef.current
		if (!previewEl) {
			desktopPreviewImageRef.current = nextImage
			setDesktopPreviewImage(nextImage)
			return
		}

		desktopPreviewAnimationRef.current?.kill()

		const tl = gsap.timeline()
		tl.to(previewEl, {
			autoAlpha: 0,
			duration: 0.18,
			ease: 'power2.out',
			onComplete: () => {
				desktopPreviewImageRef.current = nextImage
				setDesktopPreviewImage(nextImage)
			}
		})
		tl.to(previewEl, {
			autoAlpha: 1,
			duration: 0.24,
			ease: 'power2.out'
		})

		desktopPreviewAnimationRef.current = tl
	}

	useLayoutEffect(() => {
		if (!containerRef.current) return

		// 0) Занулюємо цифри (ваш код)
		cardData.forEach((_, i) => {
			const { suffix } = parseTitle(cardData[i]?.title ?? '0')
			if (desktopTitleRefs.current[i]) {
				desktopTitleRefs.current[i]!.textContent = `0${suffix}`
			}
			if (mobileTitleRefs.current[i]) {
				mobileTitleRefs.current[i]!.textContent = `0${suffix}`
			}
		})

		const ctx = gsap.context(() => {
			// ---------- SVG draw prep ----------
			const path = svgPathRef.current
			if (path) {
				const length = path.getTotalLength()

				// підготовка для "промальовки"
				gsap.set(path, {
					strokeDasharray: length,
					strokeDashoffset: length,
					opacity: 1
				})
			}

			// ---------- Lines prep ----------
			gsap.set(topLineRef.current, { scaleY: 0, transformOrigin: 'top' })
			gsap.set(bottomLineRef.current, {
				scaleX: 0,
				transformOrigin: 'left'
			})
			gsap.set([topLineRef.current, bottomLineRef.current], {
				opacity: 1
			})
			gsap.set([headingRef.current, infoRef.current], {
				autoAlpha: 0,
				y: 20
			})
			gsap.set(desktopCardsRef.current, { autoAlpha: 0, y: 24 })

			// ---------- Timeline ----------
			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: 'top 80%',
					once: true
				},
				defaults: { ease: 'power2.out' }
			})

			// 1) Лінії (вертикальна, потім горизонтальна)
			tl.to(topLineRef.current, { scaleY: 1, duration: 0.3 }, 0)

			// 2) Промальовка SVG
			if (path) {
				tl.to(
					path,
					{
						strokeDashoffset: 0,
						strokeOpacity: 0.25,
						duration: 0.45,
						ease: 'power1.inOut'
					},
					0.45
				)
			}

			tl.to(bottomLineRef.current, { scaleX: 1, duration: 0.45 }, 1)
			tl.to(
				headingRef.current,
				{ autoAlpha: 1, y: 0, duration: 0.4 },
				1.55
			)
			tl.to(infoRef.current, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.7)
			tl.to(
				desktopCardsRef.current,
				{ autoAlpha: 1, y: 0, duration: 0.45 },
				1.9
			)

			// 3) Ваш count-up — залишаємо, але підключимо в той самий tl (щоб “пачкою”)
			cardData.forEach((_, i) => {
				const { num, suffix } = parseTitle(cardData[i]?.title ?? '0')
				const counter = { value: 0 }

				tl.to(
					counter,
					{
						value: num,
						duration: 1.1,
						ease: 'power2.out',
						onUpdate: () => {
							const value = `${formatNumber(counter.value)}${suffix}`
							if (desktopTitleRefs.current[i]) {
								desktopTitleRefs.current[i]!.textContent = value
							}
							if (mobileTitleRefs.current[i]) {
								mobileTitleRefs.current[i]!.textContent = value
							}
						}
					},
					2.4 + i * 0.12 // старт після появи desktop cards
				)
			})
		}, containerRef)

		return () => ctx.revert()
	}, [])

	useLayoutEffect(() => {
		return () => {
			desktopPreviewAnimationRef.current?.kill()
		}
	}, [])

	return (
		<div
			id='about'
			ref={containerRef}
			className='mt-8 md:mt-[50px] container flex flex-col gap-6 md:gap-[75px]'
		>
			<div className='grid lg:grid-cols-2 gap-5'>
				<div className={'hidden md:flex justify-center relative h-max'}>
					<div
						ref={topLineRef}
						className={
							'absolute -top-[50px] w-[3px] h-8 bg-secondary-blue/25'
						}
					/>

					<svg
						width='200'
						height='148'
						viewBox='0 0 200 148'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							ref={svgPathRef}
							d='M159.227 131.391C161.038 134.053 163.474 137.164 166.693 140.344L167.404 141.035C169.159 142.713 171.34 144.597 173.979 146.5H162.492C160.101 145.251 156.686 143.125 153.406 139.687L152.723 138.948C150.306 136.26 148.692 133.59 147.613 131.391H159.227ZM138.188 131.391C139.999 134.053 142.435 137.164 145.654 140.344L146.365 141.035C148.12 142.713 150.301 144.597 152.939 146.5H141.453C138.895 145.164 135.166 142.824 131.684 138.948C129.267 136.26 127.652 133.59 126.573 131.391H138.188ZM78.9609 4.26465C83.0383 1.36213 88.1056 0.703995 92.0742 2.4873V2.48828C93.015 2.91494 96.1801 4.29488 97.6191 7.73828C98.9175 10.8485 97.9872 13.6755 97.6475 14.5527C94.8654 19.2086 92.0839 23.8656 89.3018 28.5215L88.457 29.9336L89.9414 30.6445C90.6445 30.9808 91.3467 31.3157 92.0479 31.6504C92.7491 31.9851 93.4496 32.3196 94.1514 32.6553L95.3008 33.2051L96.0293 32.1602C100.192 26.1891 104.382 20.1776 108.546 14.2061C112.135 11.0962 117.345 10.4396 121.479 12.5215V12.5225C125.97 14.7814 128.306 19.8269 127.062 24.6797C125.697 26.9646 124.333 29.2502 122.968 31.5352C121.565 33.8821 120.163 36.2293 118.761 38.5762L117.732 40.2979L119.674 40.7988C121.492 41.2678 123.311 41.7356 125.129 42.2031C126.948 42.6708 128.766 43.1377 130.583 43.6064L130.723 43.6426L130.866 43.6514C131.484 43.689 132.725 43.8434 133.972 44.6377L133.973 44.6387C134.779 45.1512 135.297 45.7493 135.603 46.1729C136.288 47.4827 136.973 48.793 137.658 50.1035C138.35 51.4277 139.043 52.7524 139.736 54.0771C155.15 89.6413 168.087 116.284 174.944 127.62L175.589 128.67C176.972 130.89 179.505 134.407 183.44 138.253L184.247 139.026L184.502 139.266L184.506 139.269C187.822 142.351 191.146 144.707 194.088 146.49H183.594C180.69 144.703 177.21 142.23 173.683 138.856C171.213 136.491 168.283 133.276 165.524 129.116C152.218 102.998 138.902 76.8549 125.595 50.7363L125.318 50.1943L124.743 49.9971L115.258 46.7578L114.112 46.3662L113.488 47.4033C113.262 47.7798 113.036 48.1578 112.812 48.5322C112.589 48.9073 112.367 49.2799 112.144 49.6504L111.188 51.2383L112.939 51.8418C114.395 52.3434 115.849 52.8445 117.303 53.3447C117.915 53.5553 118.527 53.7659 119.139 53.9766C114.564 57.7668 109.99 61.5586 105.416 65.3496C100.651 69.2987 95.8859 73.2472 91.1211 77.1953C87.8899 70.3989 84.6599 63.6022 81.4297 56.8057C78.4344 50.5034 75.4375 44.2018 72.4414 37.8994L72.6982 37.9873V37.9883C73.9093 38.4057 75.1215 38.8238 76.332 39.2402L77.458 39.627L78.0908 38.6182L79.4355 36.4717L80.4404 34.8672L78.6494 34.2559L65.8301 29.877L62.4854 28.7354L63.9873 31.9346L110.275 130.519L110.681 131.381H116.949C118.097 133.988 120 137.451 123.137 140.941V140.942C125.227 143.271 127.397 145.087 129.387 146.49H44.4629C39.3941 145.422 26.5858 142.005 15.9316 130.86C8.31345 122.891 5.13802 114.472 3.76953 109.715C4.05736 108.549 5.26206 104.821 9.14453 103.086C12.6748 101.508 17.0436 102.169 20.1514 104.842C29.9558 114.225 39.7652 123.604 49.5742 132.981L50.0088 133.396H78.0576L78.1494 133.386C78.6461 133.324 82.8674 132.736 85.3301 129.014L85.5625 128.644C86.9596 126.3 86.9861 123.946 86.667 122.202C86.3852 120.662 85.8231 119.538 85.625 119.174C78.6141 104.423 71.602 89.6712 64.5898 74.9199C57.6527 60.3264 50.7152 45.7331 43.7793 31.1396C44.245 29.3496 45.5918 25.4817 49.4404 22.415L49.4414 22.4141C52.2716 20.157 55.2197 19.3161 56.9229 18.9727L62.8213 20.668L63.7139 20.9238L64.3418 20.2393C69.2153 14.9179 74.0877 9.59064 78.9609 4.26465ZM76.6143 114.45L76.6475 114.52L76.6875 114.585C77.0005 115.093 78.2013 117.085 78.9639 119.35C79.3452 120.482 79.5919 121.609 79.5967 122.607C79.6014 123.598 79.3704 124.358 78.9121 124.914C78.46 125.461 77.7762 125.823 76.833 126.05C76.115 126.222 75.3347 126.297 74.5215 126.343L73.6982 126.381C68.337 126.596 60.7753 126.733 51.2383 126.399C41.5614 117.139 31.8795 107.883 22.1982 98.627L22.0723 98.5068L21.9229 98.418L21.6289 98.249C20.0589 97.3661 16.8313 95.8781 12.6953 96.2002H12.6748L12.6133 96.2051C8.31546 96.5611 5.10215 98.7057 2.95801 100.774C2.53272 101.185 2.14656 101.595 1.79883 101.992C1.53843 99.2192 1.41867 96.1208 1.56055 92.7578L1.61035 91.7529C2.07019 83.7441 3.88164 77.1364 5.62012 72.3672C11.5055 66.4095 17.3904 60.4518 23.2744 54.4941C28.7375 48.9627 34.2 43.4308 39.6641 37.8994C51.9972 63.449 64.2784 88.8951 76.6143 114.45ZM22.2168 61.998C18.5475 61.9981 15.457 64.8591 15.457 68.5283C15.4572 72.1974 18.5476 75.0576 22.2168 75.0576C25.886 75.0576 28.9764 72.1973 28.9766 68.5283C28.9766 64.8592 25.8862 61.9981 22.2168 61.998ZM84.0371 37.3574L82.7324 39.5391L81.7822 41.126L83.5312 41.7275C87.2358 43.0012 90.9399 44.2757 94.6436 45.5508C98.347 46.8258 102.051 48.1011 105.756 49.375L106.879 49.7607L107.513 48.7568C107.746 48.3865 107.978 48.0157 108.209 47.6475C108.44 47.2787 108.671 46.9116 108.902 46.5449L109.915 44.9395L108.118 44.3252L85.8096 36.708L84.6602 36.3154L84.0371 37.3574ZM116.26 15.4697C112.59 15.4697 109.5 18.3308 109.5 22C109.5 25.5547 112.4 28.3504 115.918 28.5215L116.26 28.5303C119.929 28.5303 123.02 25.6692 123.02 22L123.011 21.6582C122.832 18.2675 120.005 15.6441 116.602 15.4785L116.26 15.4697ZM87 5.44043C83.3307 5.44047 80.2403 8.3006 80.2402 11.9697C80.2402 15.5244 83.1407 18.3201 86.6582 18.4912L87 18.5C90.6694 18.5 93.7598 15.639 93.7598 11.9697C93.7597 8.41505 90.8592 5.61929 87.3418 5.44824L87 5.44043Z'
							stroke='#769EEC'
							strokeOpacity='0.25'
							strokeWidth='3'
						/>
					</svg>

					<div
						ref={bottomLineRef}
						className='absolute right-0 top-1/2 -translate-y-1/2 h-[3px] w-[185px] bg-secondary-blue/25'
					/>
				</div>
				<div className='flex flex-col gap-2'>
					<div ref={headingRef}>
						<HaasGroteskText className='text-[32px] md:text-[55px]'>
							ABOUT NORTH TERRA
						</HaasGroteskText>
					</div>
					<div ref={infoRef}>
						<HaasGroteskText className='text-[#5E5E5E] text-[16px] leading-[20px] md:leading-[25px] md:text-[22px]'>
							Delivering site-ready solutions with <span className={'text-main-blue'}>35 years of
							experience</span>, supporting <span  className={'text-main-blue'}>commercial, industrial, and
							residential projects</span> across Toronto and the GTA with
							reliable execution.
						</HaasGroteskText>
					</div>
				</div>
			</div>

			<div ref={desktopCardsRef} className='grid md:grid-cols-2 gap-5'>
				<div
					ref={desktopPreviewRef}
					className='relative hidden md:flex'
				>
					<Image
						src={desktopPreviewImage}
						alt='Our Calculation'
						className='rounded-10'
						fill
						style={{ objectFit: 'cover' }}
					/>
				</div>

				<div className='hidden md:grid grid-cols-2'>
					{cardData.map((item, idx) => {
						const activeDesktopCardIdx = hoveredDesktopCardIdx ?? 0
						const isActiveCard = activeDesktopCardIdx === idx

						return (
							<div
								key={item.id}
								className={`flex h-full cursor-pointer flex-col items-center justify-center gap-2.5 aspect-square border hover:bg-secondary-blue/25 transition-all duration-200 border-[#d8d8d8] rounded-[10px] p-4 ${isActiveCard ? 'bg-secondary-blue/25' : ''}`}
								onMouseEnter={() => {
									setHoveredDesktopCardIdx(idx)
									changeDesktopPreviewImage(item.desktop)
								}}
								onMouseLeave={() => {
									setHoveredDesktopCardIdx(null)
									changeDesktopPreviewImage(
										defaultDesktopPreview
									)
								}}
							>
								<HaasGroteskText className='text-[55px]'>
									<span
										ref={el => {
											desktopTitleRefs.current[idx] = el
										}}
									/>
								</HaasGroteskText>

								<HaasGroteskText className='text-[22px]'>
									{item.description}
								</HaasGroteskText>
							</div>
						)
					})}
				</div>
				<div className='grid md:hidden grid-cols-1 gap-6'>
					{cardData.map((item, idx) => {
						const isEvenHuman = (idx + 1) % 2 === 0 // 2,4,6...
						return (
							<div
								key={item.id}
								className='relative aspect-[340/260] '
							>
								<div className={cn('w-full flex ',
									isEvenHuman
										? 'justify-start'
										: 'justify-end')}>

								<div
									className={'w-[43%] gap-2.5 flex flex-col items-center'}
								>
									<span className='text-[10vw] leading-none text-main-blue'>
										<span
											style={{ fontWeight: 500 }}
											ref={el => {
												mobileTitleRefs.current[idx] =
													el
											}}
										/>
									</span>

									<span className='text-[4vw] leading-none'>
										{item.description}
									</span>
								</div>

								</div>

								<Image src={item.image} alt={item.image} fill />
							</div>
						)
					})}
				</div>
			</div>
		</div>
	)
}

export default OurCalculation
