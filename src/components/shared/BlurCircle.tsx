import React from 'react'

import { cn } from '@/lib/utils'

const BlurCircle = ({ isRight }: { isRight?: boolean }) => {
	return (
		<div
			className={cn(
				'transition h-[200px] z-[-1] aspect-square bg-[#8FD4FF] hidden md:flex absolute rounded-full blur-[100px]',
				isRight
					? 'right-[-140px] md:right-0'
					: 'left-[-140px] md:left-0'
			)}
		/>
	)
}

export { BlurCircle }
