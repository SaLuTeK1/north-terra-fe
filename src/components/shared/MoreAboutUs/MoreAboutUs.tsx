'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image, { StaticImageData } from 'next/image'
import { useRouter } from 'next/navigation'
import React, { FC, useLayoutEffect, useRef, useState } from 'react'

import { CursorFollowerInsideSection } from '@/components/shared/CustomCursor/CustomCursor'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useIsMobile } from '@/hooks/useIsMobile'

gsap.registerPlugin(ScrollTrigger)

interface IProps {
	background?: StaticImageData
}

const MoreAboutUs: FC<IProps> = ({ background }) => {
	const sectionRef = useRef<HTMLDivElement>(null)
	const imageRef = useRef<HTMLImageElement>(null)
	const isMobile = useIsMobile()
	const router = useRouter()
	const [hovered, setHovered] = useState(false)

	useLayoutEffect(() => {
		if (!sectionRef.current || !imageRef.current || isMobile) return

		const el = imageRef.current
		const ctx = gsap.context(() => {
			gsap.to(el, {
				// objectPosition: 'center 0%',
				yPercent: -20,
				ease: 'none',
				scrollTrigger: {
					trigger: sectionRef.current!,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true,
					markers: true
				}
			})
		}, sectionRef)

		const id = setTimeout(() => ScrollTrigger.refresh(), 0)

		return () => {
			clearTimeout(id)
			ctx.revert()
		}
	}, [isMobile])

	return (
		<>
			<section
				onClick={() => (isMobile ? {} : router.push('/lets-talk'))}
				onMouseEnter={() => setHovered(true)}
				onMouseLeave={() => setHovered(false)}
				ref={sectionRef}
				className='relative cursor-none w-full h-[270px] lg:h-auto overflow-hidden'
			>
				<CursorFollowerInsideSection
					active={hovered && !isMobile}
					containerRef={sectionRef as React.RefObject<HTMLDivElement>}
				/>

				{background && (
					<Image
						ref={imageRef}
						src={background}
						alt='Background'
						fill
						className='object-cover'
						style={{ objectPosition: 'center 50%' }}
					/>
				)}

				<div className='relative z-10 mx-4 md:w-wrap md:mx-auto py-[4rem] md:py-[10.875rem] '>
					{isMobile ? (
						<div className='flex flex-col'>
							<HaasGroteskText
								style={{ lineHeight: '55px' }}
								className='flex text-[32px] lg:text-[55px] gap-5 items-center font-medium text-white'
							>
								<span className='relative bg-white rounded-full flex aspect-square h-[30px] lg:h-[55px] w-[30px] lg:w-[55px]'>
									<video
										src={'videos/Icons/MiniLogo.webm'}
										muted
										autoPlay
										loop
										playsInline
										className='w-full h-full  rounded-full object-cover z-0'
									/>
								</span>
								Do you want
							</HaasGroteskText>
							<HaasGroteskText className='flex text-[32px] lg:text-[55px] font-medium text-white'>
								to know more about us?
							</HaasGroteskText>
						</div>
					) : (
						<div className='flex flex-col'>
							<HaasGroteskText
								style={{ lineHeight: '55px' }}
								className='flex text-[32px] lg:text-[55px] gap-5 items-center font-medium text-white'
							>
								<span className='relative bg-white rounded-full flex aspect-square h-[30px] lg:h-[55px] w-[30px] lg:w-[55px]'>
									<video
										src={'videos/Icons/MiniLogo.webm'}
										muted
										autoPlay
										loop
										playsInline
										className='w-full h-full object-cover z-0'
									/>
								</span>
								Do you want
							</HaasGroteskText>
							<HaasGroteskText className='flex text-[32px] lg:text-[55px] font-medium text-white'>
								to know more about us?
							</HaasGroteskText>
						</div>
					)}
				</div>

				<div className='flex w-full absolute bottom-5 px-4 md:hidden'>
					<button
						onClick={() => router.push('/lets-talk')}
						className='w-full bg-white rounded-[6px] text-main-blue font-medium z-20 font-inter py-4'
					>
						See our work in motion
					</button>
				</div>
			</section>
		</>
	)
}

export { MoreAboutUs }
