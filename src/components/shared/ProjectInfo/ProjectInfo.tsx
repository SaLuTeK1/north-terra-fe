import { FC, PropsWithChildren } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cn } from '@/lib/utils'
import { IProjectHighlight } from '@/shared/interfaces/project.interface'

interface IProps extends PropsWithChildren {
	item: IProjectHighlight
}

const ProjectInfo: FC<IProps> = ({ item, children }) => {
	const { title, description } = item
	return (
		<div className={cn('flex flex-col gap-5')}>
			<HaasGroteskText
				className={
					'text-[32px] leading-[36px] md:leading-[55px] md:text-[50px] font-medium'
				}
			>
				{title}
			</HaasGroteskText>
			<ul className={'list-disc pl-6'}>
				{description.map((li, index) => (
					<li
						style={{
							lineHeight: '27px'
						}}
						className={'text-[22px] font-medium text-maingrey'}
						key={index + li}
					>
						{li}
					</li>
				))}
			</ul>
			<span>{children}</span>
		</div>
	)
}

export { ProjectInfo }
