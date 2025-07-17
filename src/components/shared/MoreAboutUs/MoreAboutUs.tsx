'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image, { StaticImageData } from 'next/image'
import React, { FC, useEffect, useRef } from 'react'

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

	useEffect(() => {
		if (typeof window === 'undefined' || isMobile) return

		const el = imageRef.current

		if (el && sectionRef.current) {
			gsap.to(el, {
				objectPosition: 'center 0%',
				ease: 'none',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			})
		}
	}, [isMobile])

	return (
		<section
			ref={sectionRef}
			className='relative w-full h-[270px] lg:h-[400px] overflow-hidden'
		>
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

			<div className='relative z-10 mx-4 md:w-wrap md:mx-auto py-[4rem] md:py-[10.875rem] flex flex-row justify-between items-end'>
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
									className='w-full h-full object-cover z-0'
								/>
							</span>
							Do you want
						</HaasGroteskText>
						<HaasGroteskText className='flex text-[32px] lg:text-[55px] font-medium text-white'>
							to know more about us?
						</HaasGroteskText>
					</div>
				) : (
					<div className='flex flex-col' data-speed='1.05'>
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
				<button className='w-full bg-white rounded-[6px] text-main-blue font-medium z-20 font-inter py-4'>
					See our work in motion
				</button>
			</div>
		</section>
	)
}

export { MoreAboutUs }
