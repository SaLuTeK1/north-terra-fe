import { FC, PropsWithChildren } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cn } from '@/lib/utils'
import { IProject } from '@/shared/interfaces/project.interface'

interface IProps extends PropsWithChildren {
	item: IProject
}

const ProjectInfo: FC<IProps> = ({ item, children }) => {
	const { name } = item
	return (
		<div className={cn('flex flex-col gap-5 px-3')}>
			<HaasGroteskText
				className={
					'text-[32px] leading-[36px] lg:leading-[55px] lg:text-[50px] font-medium'
				}
			>
				{name}
			</HaasGroteskText>
			<span>{children}</span>
		</div>
	)
}

export { ProjectInfo }
