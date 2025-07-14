'use client'

import React, { FC } from 'react'

import YCarousel from '@/components/shared/EmblaCarousel/YCarousel/YCarousel'
import { HoverVideoCard } from '@/components/shared/HoverVideoCard/HoverVideoCard'
import { InfoCard } from '@/components/shared/InfoCard/InfoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cardData, ourEquip } from '@/configs/db'
import { IEquipment } from '@/shared/interfaces/equipments.interface'
import { ICard } from '@/shared/interfaces/info.card.interface'

const OurEquip: FC = () => {
	return (
		<div className='max-w-max-wrap md:w-wrap md:mx-auto mx-4'>
			<span className='flex flex-col items-center gap-5'>
				<HaasGroteskText className='lg:text-[75px] text-[40px] font-medium text-center'>
					Our Equipment
				</HaasGroteskText>
				<span className='font-inter text-center w-full lg:w-[72%] font-medium text-maingrey text-[22px] mb-[50px]'>
					We operate with industry-leading machinery and
					software&#39;s to support accuracy and efficiency at every
					stage.
				</span>
			</span>

			<div className='hidden md:grid md:grid-cols-3 grid-cols-1 md:grid-rows-2 gap-5 mb-[50px] md:mb-[100px]'>
				{ourEquip.map(i => (
					<HoverVideoCard
						className={'h-[200px]'}
						key={i.id}
						id={i.id}
						video={i.video}
					/>
				))}
			</div>
			<div className={'md:hidden mt-[25px] mb-[70px]'}>
				<YCarousel<IEquipment>
					slides={ourEquip}
					slideClassName={'h-[240px]'}
					renderSlide={e => (
						<div className={'p-4'}>
							<HoverVideoCard
								className={'h-[200px]'}
								key={e.id}
								id={e.id}
								video={e.video}
							/>
						</div>
					)}
				/>
			</div>
		</div>
	)
}

export { OurEquip }
