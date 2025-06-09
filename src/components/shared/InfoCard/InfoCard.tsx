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
	const { id, description, title, bg } = cardInfo

	return (
		<Card
			className={cn('relative rounded-[20px] overflow-hidden', className)}
		>
			{bg && (
				<span className='absolute z-0 w-full'>
					<Image
						src={bg}
						alt={title}
						width={380}
						height={490} // або реальні пропорції
						className='w-full relative h-auto object-cover'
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
