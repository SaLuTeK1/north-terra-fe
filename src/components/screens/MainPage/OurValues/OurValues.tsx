import React from 'react'

import { HoverVideoCard } from '@/components/shared/HoverVideoCard/HoverVideoCard'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { ourValues } from '@/configs/db'

const OurValues = () => {
	return (
		<div className={'wrap mx-auto mt-[100px]'}>
			<div className={'flex flex-col gap-5 items-center mb-[50px]'}>
				<HaasGroteskText
					className={'font-medium text-[75px] text-center'}
				>
					Our Values
				</HaasGroteskText>
				<span
					className={
						'text-center text-maingrey text-[22px] font-inter font-medium w-[70%]'
					}
				>
					At North Terra, our values are more than words — they guide
					our decisions, shape our space’s, and define how we build
					trust with every project.
				</span>
			</div>
			<div>
				<div className='grid grid-cols-3 grid-rows-2 gap-5 mb-[100px]'>
					{ourValues.map(i => (
						<HoverVideoCard
							className={'px-5 py-6'}
							key={i.id}
							id={i.id}
							video={i.video}
							name={i.name}
							description={i.description}
						/>
					))}
				</div>
			</div>
		</div>
	)
}

export { OurValues }
