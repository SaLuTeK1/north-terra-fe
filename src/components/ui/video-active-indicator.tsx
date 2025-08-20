import { FC } from 'react'

import { LazyVideo } from '@/components/ui/LazyVideo'

import { cn } from '@/lib/utils'

interface IProps {
	isActive?: boolean
	className?: string
	activeVideo: string
	inactiveVideo: string
}

const ActiveIndicatorWithVideo: FC<IProps> = ({
	isActive,
	className,
	activeVideo,
	inactiveVideo,
	...rest
}) => {
	return (
		<div
			className={cn('relative', className)}
			{...rest}
		>
			<LazyVideo
				src={isActive ? activeVideo : inactiveVideo}
				className='absolute inset-0 w-full h-full object-cover rounded-full pointer-events-none'
				muted
				playsInline
				preload="metadata"
			/>
		</div>
	)
}

export { ActiveIndicatorWithVideo }
