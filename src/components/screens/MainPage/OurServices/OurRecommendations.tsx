'use client'

import React, { FC, useState } from 'react'

import { Comments } from '@/components/screens/MainPage/OurServices/Comments'
import { ActiveButton } from '@/components/shared/ActiveButton/ActiveButton'
import { CaseCard } from '@/components/shared/CaseCard/CaseCard'

import { ourRecommendations } from '@/configs/db'

const OurRecommendations: FC = () => {
	const [activeId, setActiveId] = useState(1)
	const activeItem = ourRecommendations.find(i => i.id === activeId)!

	return (
		<div
			className={
				'grid grid-cols-[584px_480px] justify-between items-center w-full'
			}
		>
			<div className='relative flex items-center justify-between gap-5 h-[480px]'>
				<CaseCard
					item={activeItem.image}
					className='w-[500px] h-full'
				/>
				<div className='flex flex-col items-center justify-between gap-5'>
					{ourRecommendations.map(item => (
						<ActiveButton
							key={item.id}
							activeId={activeId}
							item={item}
							onClick={() => setActiveId(item.id)}
						/>
					))}
				</div>
			</div>
			<Comments comment={activeItem} />
		</div>
	)
}

export { OurRecommendations }
