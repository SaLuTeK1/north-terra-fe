import { FC, PropsWithChildren } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cn } from '@/lib/utils'

interface IProps extends PropsWithChildren {
	item: {
		title: string
		description: string
	}
}

const ProjectInfo: FC<IProps> = ({ item, children }) => {
	const { title, description } = item
	return (
		<div className={cn('flex flex-col gap-5')}>
			<HaasGroteskText
				style={{
					lineHeight: '55px'
				}}
				className={'text-[50px] font-medium'}
			>
				{title}
			</HaasGroteskText>
			<p
				style={{
					lineHeight: '27px'
				}}
				className={'text-[22px] font-medium text-maingrey'}
			>
				{description}
			</p>
			<span>{children}</span>
		</div>
	)
}

export { ProjectInfo }
