import React, { FC } from 'react'

import { ActiveIndicatorWithVideo } from '@/components/ui/video-active-indicator'

interface IProps {
	onClick: (id: number) => void
	activeId: number
	item: {
		id: number
	}
}

const ActiveButton: FC<IProps> = ({ activeId, item, onClick }) => {
	return (
		<div
			key={item.id}
			className='flex items-center gap-[10px] justify-between cursor-pointer'
			onClick={() => onClick(item.id)}
		>
			<span className='font-inter text-[14px] font-medium w-[16px]'>
				#{item.id}
			</span>

			<ActiveIndicatorWithVideo
				className='h-[35px] aspect-square'
				isActive={activeId === item.id}
				activeVideo='videos/AEA/Buttons/ProjectButtons/ProjectsCircleBlue.webm'
				inactiveVideo='videos/AEA/Buttons/ProjectButtons/ProjectsCircleBlue.webm'
			/>
		</div>
	)
}

export { ActiveButton }
