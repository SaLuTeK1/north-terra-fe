'use client'

import { FC } from 'react'

import { Card } from '@/components/ui/card'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useHoverVideo } from '@/hooks/useHoverVideo'

import { cn } from '@/lib/utils'
import { ICard } from '@/shared/interfaces/info.card.interface'

interface IProps {
	className?: string
	cardInfo: ICard
	isBig?: boolean
}

const InfoCard: FC<IProps> = ({ className, cardInfo, isBig }) => {
	const { id, description, title, bg } = cardInfo
	const { videoRef, handleMouseEnter, handleMouseLeave } = useHoverVideo()

	return (
		<Card
			className={cn('relative rounded-[20px] overflow-hidden', className)}
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			{bg && (
				<span className='absolute z-0 w-full'>
					<video
						ref={videoRef}
						src={bg}
						muted
						playsInline
						className='w-full h-full object-cover rounded-lg'
					/>
				</span>
			)}

			<div
				className={cn(
					'relative h-full px-5 z-10 flex flex-col justify-between gap-12',
					bg ? 'py-5' : 'py-6'
				)}
			>
				<span>#{id}</span>
				<div className={'flex flex-col'}>
					<HaasGroteskText className={'text-[55px] font-medium'}>
						{title}
					</HaasGroteskText>
					<span
						style={{
							lineHeight: '27px'
						}}
						className={cn(
							'font-medium text-[22px] text-maingrey',
							isBig && 'w-1/2'
						)}
					>
						{description}
					</span>
				</div>
			</div>
		</Card>
	)
}

export { InfoCard }
