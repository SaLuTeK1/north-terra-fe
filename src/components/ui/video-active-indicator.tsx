import { FC } from 'react'

import { useHoverVideo } from '@/hooks/useHoverVideo'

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
	const { videoRef, handleMouseEnter, handleMouseLeave } = useHoverVideo()

	return (
		<div
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			className={cn('relative', className)}
			{...rest}
		>
			<video
				ref={videoRef}
				src={isActive ? activeVideo : inactiveVideo}
				className='absolute inset-0 w-full h-full object-cover rounded-full pointer-events-none'
				muted
				playsInline
			/>
		</div>
	)
}

export { ActiveIndicatorWithVideo }
