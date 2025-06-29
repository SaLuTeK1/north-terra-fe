import Link from 'next/link'
import { FC } from 'react'

import { useHoverVideo } from '@/hooks/useHoverVideo'

import { cn } from '@/lib/utils'

const VideoButton = ({
	link,
	video,
	className,
	...rest
}: {
	link: string
	video: string
	className?: string
}) => {
	const { videoRef, handleMouseEnter, handleMouseLeave } = useHoverVideo()

	return (
		<Link
			href={link}
			className={cn(
				'w-[155px] h-[44px] cursor-pointer relative flex items-center justify-center overflow-hidden rounded-lg',
				className
			)}
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			{...rest}
		>
			<video
				ref={videoRef}
				src={video}
				muted
				playsInline
				className='w-full h-full object-cover z-0'
			/>
		</Link>
	)
}

export { VideoButton }
