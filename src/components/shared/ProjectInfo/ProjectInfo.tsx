import { FC, PropsWithChildren } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { cn } from '@/lib/utils'
import { IProject } from '@/shared/interfaces/project.interface'

interface IProps extends PropsWithChildren {
	item: IProject
}

const ProjectInfo: FC<IProps> = ({ item, children }) => {
	const { name, showOfDescription } = item
	return (
		<div className={cn('flex flex-col gap-5 px-3')}>
			<HaasGroteskText
				className={
					'text-[32px] leading-[36px] lg:leading-[55px] lg:text-[50px] font-medium'
				}
			>
				{name}
			</HaasGroteskText>
			<div
				className='mt-5 font-inter text-[22px] text-maingrey prose prose-invert max-w-none [&_ul]:list-disc [&_ul]:pl-5'
				dangerouslySetInnerHTML={{ __html: showOfDescription }}
			/>
			<span>{children}</span>
		</div>
	)
}

export { ProjectInfo }
