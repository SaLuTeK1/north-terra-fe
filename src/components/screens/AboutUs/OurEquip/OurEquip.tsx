'use client'

import { FC } from 'react'

import { HoverVideoCard } from '@/components/shared/HoverVideoCard/HoverVideoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ourEquip } from '@/configs/db'

const OurEquip: FC = () => {
	return (
		<div className='max-w-max-wrap lg:w-wrap lg:mx-auto mx-4'>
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

			<div className='grid lg:grid-cols-3 grid-cols-1 lg:grid-rows-2 gap-5 mb-[50px] lg:mb-[100px]'>
				{ourEquip.map(i => (
					<HoverVideoCard
						className={'h-[200px]'}
						key={i.id}
						id={i.id}
						video={i.video}
					/>
				))}
			</div>
		</div>
	)
}

export { OurEquip }
