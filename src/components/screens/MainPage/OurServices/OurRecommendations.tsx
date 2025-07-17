'use client'

import React, { FC } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

const OurRecommendations: FC = () => {
	// const [activeId, setActiveId] = useState(1)
	// const activeItem = ourRecommendations.find(i => i.id === activeId)!

	return (
		<div className={'w-wrap mx-auto flex flex-col gap-[50px] items-center'}>
			<HaasGroteskText className={'font-medium text-[75px] text-center'}>
				Our Partners
			</HaasGroteskText>
			{/*<div*/}
			{/*	className={*/}
			{/*		'grid grid-cols-[584px_480px] justify-between items-center w-full'*/}
			{/*	}*/}
			{/*>*/}
			{/*	<div className='relative flex items-center justify-between gap-5 h-[480px]'>*/}
			{/*		<CaseCard*/}
			{/*			item={activeItem}*/}
			{/*			className='w-[500px] h-full'*/}
			{/*		/>*/}
			{/*		<div className='flex flex-col items-center justify-between gap-5'>*/}
			{/*			{ourRecommendations.map(item => (*/}
			{/*				<ActiveButton*/}
			{/*					key={item.id}*/}
			{/*					activeId={activeId}*/}
			{/*					item={item}*/}
			{/*					onClick={() => setActiveId(item.id)}*/}
			{/*				/>*/}
			{/*			))}*/}
			{/*		</div>*/}
			{/*	</div>*/}
			{/*	<Comments comment={activeItem} />*/}
			{/*</div>*/}
		</div>
	)
}

export { OurRecommendations }
