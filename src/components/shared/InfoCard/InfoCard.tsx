'use client'

import Image from 'next/image'
import { FC } from 'react'

import { Card } from '@/components/ui/card'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cn } from '@/lib/utils'
import { ICard } from '@/shared/interfaces/info.card.interface'

interface IProps {
	className?: string
	cardInfo: ICard
	isBig?: boolean
}

const InfoCard: FC<IProps> = ({ className, cardInfo, isBig }) => {
	const { id, description, title, bg, image } = cardInfo

	return (
		<Card
			className={cn(
				'relative rounded-10 lg:rounded-[20px] overflow-hidden',
				className
			)}
		>
			{bg && (
				<span className='absolute z-0 w-full h-full'>
					<video
						src={bg}
						autoPlay
						loop
						muted
						playsInline
						className='hidden md:flex w-full h-full object-contain rounded-lg'
					/>
					{image && (
						<Image
							className={'flex md:hidden'}
							src={image}
							alt={title}
							fill
						/>
					)}
				</span>
			)}

			<div
				className={cn(
					'relative h-full px-4 lg:px-5 z-10 flex flex-col justify-between gap-6 lg:gap-12 ',
					bg ? 'lg:py-5 py-4' : 'lg:py-6 py-4'
				)}
			>
				<span>#{id}</span>
				<div className={'flex flex-col gap-4 lg:gap-0'}>
					<HaasGroteskText
						className={
							'text-[32px] md:text-[38px] lg:text-[55px] font-medium'
						}
					>
						{title}
					</HaasGroteskText>
					<span
						className={cn(
							'font-medium text-[16px] font-inter leading-5 lg:leading-[27px] lg:text-[22px] text-maingrey',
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
