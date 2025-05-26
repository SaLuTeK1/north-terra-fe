import React, { FC } from 'react'

import { ActiveIndicator } from '@/components/ui/active-indicator'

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
			className='flex items-center gap-[10px] cursor-pointer'
			onClick={() => onClick(item.id)}
		>
			<span className='font-inter text-[14px] font-medium'>
				#{item.id}
			</span>
			<ActiveIndicator
				isActive={activeId === item.id}
				className='h-[35px]'
			/>
		</div>
	)
}

export { ActiveButton }
