'use client'

import Image from 'next/image'
import { FC } from 'react'

import { LazyVideo } from '@/components/ui/LazyVideo'
import { Card } from '@/components/ui/card'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useHoverVideo } from '@/hooks/useHoverVideo'
import { useIsMobile } from '@/hooks/useIsMobile'

import { cn } from '@/lib/utils'

const HoverVideoCard: FC<{
	id: number
	video?: string
	image?: string
	name?: string
	description?: string
	className?: string
	currentTime?: number
}> = ({ id, video, image, name, description, className, currentTime }) => {
	const isMobile = useIsMobile()
	const { videoRef, handleMouseEnter, handleMouseLeave } =
		useHoverVideo(currentTime)

	return (
		<Card
			className={cn(
				'relative overflow-hidden w-full rounded-[10px] flex items-center',
				className
			)}
			onMouseEnter={!isMobile ? handleMouseEnter : undefined}
			onMouseLeave={!isMobile ? handleMouseLeave : undefined}
		>
			<span className='absolute top-5 z-10 left-5 font-inter font-medium text-[20px] text-maingrey'>
				#{id}
			</span>
			<div className={'flex flex-col w-full'}>
				<span className='flex justify-center relative md:static h-[132px] md:h-auto z-0 w-full items-center'>
					{isMobile ? (
						image ? (
							<Image
								src={image}
								alt={name || `Equipment ${id}`}
								fill
								className='w-full h-full object-cover rounded-lg'
							/>
						) : (
							<LazyVideo
								src={video || ''}
								muted
								className='w-full h-full object-cover rounded-lg'
								preload='metadata'
							/>
						)
					) : (
						<video
							ref={videoRef}
							src={video || ''}
							muted
							playsInline
							className='w-full h-full object-cover rounded-lg'
							preload='metadata'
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
