import React, { FC } from 'react'

import { ActiveIndicator } from '@/components/ui/active-indicator'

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

			<ActiveIndicator
				className='h-[35px] aspect-square'
				isActive={activeId.id === item.id}
			/>
		</div>
	)
}

export { ActiveButton }
