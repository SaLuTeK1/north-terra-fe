'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image, { StaticImageData } from 'next/image'
import { FC, useEffect, useRef } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import Artem from '@/assets/images/Peoples/ArtemOnline.png'

gsap.registerPlugin(ScrollTrigger)

interface IProps {
	background?: StaticImageData
}

const MoreAboutUs: FC<IProps> = ({ background }) => {
	const sectionRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (typeof window === 'undefined' || window.innerWidth < 768) return

		const bg = sectionRef.current?.querySelector('[data-parallax-bg]')

		if (bg) {
			gsap.to(bg, {
				yPercent: 25,
				ease: 'none',
				scrollTrigger: {
					trigger: sectionRef.current,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			})
		}
	}, [])

	return (
		<section
			ref={sectionRef}
			className='relative w-full h-[210px] lg:h-[300px] overflow-hidden'
		>
			{background && (
				<>
					<Image
						src={background}
						alt='Background'
						fill
						className='object-cover'
						data-parallax-bg
					/>
				</>
			)}

			<div className='relative z-10 mx-4 lg:w-wrap lg:mx-auto py-5 lg:py-[4.875rem] flex flex-row justify-between items-end'>
				<div className='flex flex-col' data-speed='1.1'>
					<HaasGroteskText
						style={{ lineHeight: '55px' }}
						className='flex text-[32px] lg:text-[55px] gap-5 items-center font-medium text-white'
					>
						<span className='relative flex aspect-square h-[30px] lg:h-[55px] w-[30px] lg:w-[55px]'>
							<Image
								objectFit={'cover'}
								src={Artem}
								fill
								alt={'Artem-image'}
							/>
						</span>
						Do you want
					</HaasGroteskText>
					<HaasGroteskText className='flex text-[32px] lg:text-[55px] font-medium text-white'>
						to know more about us?
					</HaasGroteskText>
				</div>
			</div>
			<div className={'flex w-full absolute bottom-5  px-4 md:hidden'}>
				<button
					className={
						'w-full bg-white rounded-[6px] text-main-blue font-medium z-20 font-inter py-4'
					}
				>
					See our work in motion
				</button>
			</div>
		</section>
	)
}

export { MoreAboutUs }
