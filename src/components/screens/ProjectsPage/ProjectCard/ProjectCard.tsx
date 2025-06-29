import Image from 'next/image'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useToggleCard } from '@/hooks/useToggleCard'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { cn } from '@/lib/utils'
import { IProject } from '@/shared/interfaces/project.interface'

const ProjectCard = ({
	data,
	isActive,
	onToggle
}: {
	data: IProject
	isActive: boolean
	onToggle: () => void
}) => {
	const { name, area, description } = data
	const { contentRef, arrowRef } = useToggleCard(isActive)
	return (
		<div
			onClick={onToggle}
			className={cn(
				'py-5 transition',
				isActive
					? 'border-t-[3px] border-black'
					: 'border-t border-main-grey-2'
			)}
		>
			<div className={'flex items-center justify-between'}>
				<HaasGroteskText className={'font-medium text-[55px]'}>
					{name}
				</HaasGroteskText>
				<ArrowIcon
					width={50}
					height={25}
					className={cn(
						'fill-black', // default
						isActive && 'fill-[#1E458A]' // active color
					)}
					ref={arrowRef}
				/>
			</div>
			<p
				className={
					'font-inter mt-5 font-medium text-[22px] text-maingrey'
				}
			>
				{description}
			</p>
			<div ref={contentRef}>
				<p
					className={
						'font-inter mt-5 font-medium text-[22px] text-maingrey'
					}
				>
					{description}
				</p>
			</div>
			<div
				className={
					'relative w-full mt-5 h-[400px] rounded-10 shadow-[0_0_20px_rgba(0,0,0,0.25)]'
				}
			>
				<Image
					className={'rounded-10'}
					src={area.image}
					alt={area.location}
					fill
					objectFit={'cover'}
				/>
			</div>
		</div>
	)
}

export { ProjectCard }
