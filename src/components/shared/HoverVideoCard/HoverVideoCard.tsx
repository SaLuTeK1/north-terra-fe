'use client'

import { FC, useEffect, useRef, useState } from 'react'

import { Card } from '@/components/ui/card'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cn } from '@/lib/utils'

const HoverVideoCard: FC<{
	id: number
	video?: string
	name?: string
	description?: string
	className?: string
}> = ({ id, video, name, description, className }) => {
	const videoRef = useRef<HTMLVideoElement>(null)
	const [isHovered, setIsHovered] = useState(false)

	useEffect(() => {
		const vid = videoRef.current
		if (!vid) return

		const handleEnded = () => {
			if (isHovered) {
				vid.currentTime = 0
				vid.play()
			}
		}

		vid.addEventListener('ended', handleEnded)
		return () => vid.removeEventListener('ended', handleEnded)
	}, [isHovered])

	const handleMouseEnter = () => {
		setIsHovered(true)
		videoRef.current?.play()
	}

	const handleMouseLeave = () => {
		setIsHovered(false)
	}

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
					<video
						ref={videoRef}
						src={video}
						muted
						playsInline
						className='w-full h-full object-cover rounded-lg'
					/>
				</span>
				{name && description && (
					<div className={'flex flex-col gap-4'}>
						<HaasGroteskText className={'text-[55px] font-medium'}>
							{name}
						</HaasGroteskText>
						<span
							className={
								'font-inter text-maingrey font-medium text-[22px]'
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
