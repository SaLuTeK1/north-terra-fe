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
	const { id, description, title } = cardInfo

	return (
		<Card
			className={cn('px-5 py-6 flex flex-col justify-between', className)}
		>
			<span>#{id}</span>
			<div className={'flex flex-col'}>
				<HaasGroteskText className={'text-[55px] font-medium'}>
					{title}
				</HaasGroteskText>
				<span
					className={cn(
						'font-medium text-[22px] text-maingrey',
						isBig && 'w-1/2'
					)}
				>
					{description}
				</span>
			</div>
		</Card>
	)
}

export { InfoCard }
