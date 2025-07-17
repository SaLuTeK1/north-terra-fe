import React from 'react'

import { HoverVideoCard } from '@/components/shared/HoverVideoCard/HoverVideoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'
import { VideoButton } from '@/components/ui/video-button'

import { ourValues } from '@/configs/db'

const OurValues = () => {
	return (
		<div
			className={
				'max-w-max-wrap md:w-wrap mx-4 md:mx-auto mt-[50px] md:mt-[100px]'
			}
		>
			<div className={'flex flex-col gap-5 items-center mb-[50px]'}>
				<HaasGroteskText
					className={
						'font-medium lg:text-[75px] text-[40px] text-center'
					}
				>
					Our Values
				</HaasGroteskText>
				<span
					className={
						'text-center text-maingrey text-[16px] lg:text-[22px] font-inter font-medium w-full md:w-[70%] '
					}
				>
					At North Terra, our values are more than words — they guide
					our decisions, shape our space’s, and define how we build
					trust with every project.
				</span>
			</div>
			<div>
				<div className='md:hidden flex gap-5 overflow-x-auto snap-x py-3.5 snap-mandatory scroll-pl-4'>
					{ourValues.map(i => (
						<div key={i.id} className='snap-start shrink-0 w-[85%]'>
							<HoverVideoCard
								className='px-5 py-6 h-full shadow-main-tf'
								id={i.id}
								video={i.video}
								name={i.name}
								description={i.description}
							/>
						</div>
					))}
				</div>

				{/* Desktop grid */}
				<div className='hidden md:grid md:grid-cols-3 md:grid-rows-2 gap-5'>
					{ourValues.map(i => (
						<HoverVideoCard
							className='px-5 py-6'
							key={i.id}
							id={i.id}
							video={i.video}
							name={i.name}
							description={i.description}
						/>
					))}
				</div>
				<VideoButton
					className={'w-full h-[50px] lg:h-[75px] mt-[50px]'}
					video={'videos/Buttons/ButtonOurValues.webm'}
					link={'/'}
				/>
			</div>
		</div>
	)
}

export { OurValues }
