'use client'

import { FC } from 'react'

import { Card } from '@/components/ui/card'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useHoverVideo } from '@/hooks/useHoverVideo'
import { useIsMobile } from '@/hooks/useIsMobile'

import { cn } from '@/lib/utils'

const HoverVideoCard: FC<{
	id: number
	video?: string
	name?: string
	description?: string
	className?: string
}> = ({ id, video, name, description, className }) => {
	const { videoRef, handleMouseEnter, handleMouseLeave } = useHoverVideo()
	const isMobile = useIsMobile()

	return (
		<Card
			className={cn(
				'relative overflow-hidden w-full rounded-[10px] flex items-center',
				className
			)}
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			<span className='absolute top-5 z-10 left-5 font-inter font-medium text-[20px] text-maingrey'>
				#{id}
			</span>
			<div className={'flex flex-col'}>
				<span className='flex justify-center z-0 w-full items-center'>
					{isMobile ? (
						<video
							src={video}
							muted
							className='w-full h-full object-cover rounded-lg'
						/>
					) : (
						<video
							ref={videoRef}
							src={video}
							muted
							playsInline
							className='w-full h-full object-cover rounded-lg'
						/>
					)}
				</span>
				{name && description && (
					<div className={'flex flex-col gap-4'}>
						<HaasGroteskText
							className={'text-[32px] lg:text-[55px] font-medium'}
						>
							{name}
						</HaasGroteskText>
						<span
							className={
								'font-inter text-maingrey font-medium text-[16px] lg:text-[22px]'
							}
						>
							{description}
						</span>
					</div>
				)}
			</div>
		</Card>
	)
}

export { HoverVideoCard }
