import React, { FC } from 'react'

import { ActiveIndicatorWithVideo } from '@/components/ui/video-active-indicator'

interface IProps {
	onClick: (id: string) => void
	activeId: {
		id: string
		index: number
	}
	item: {
		id: string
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
				#{activeId.index}
			</span>

			<ActiveIndicatorWithVideo
				className='h-[35px] aspect-square'
				isActive={activeId.id === item.id}
				activeVideo='videos/Buttons/ProjectsCircleBlueNew.webm'
				inactiveVideo='videos/Buttons/ProjectsCircleWhiteNew.webm'
			/>
		</div>
	)
}

export { ActiveButton }
