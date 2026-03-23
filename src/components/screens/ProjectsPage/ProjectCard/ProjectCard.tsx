import Image from 'next/image'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { IProject } from '@/shared/interfaces/project.interface'

const ProjectCard = ({
	data,
}: {
	data: IProject
	isActive: boolean
	onToggle: () => void
}) => {
	const { name, area, type } = data
	return (
		<div className='relative rounded-[10px] h-full bg-[rgba(118,158,236,0.25)] p-[5px]'>
			{type && (
				<div className='absolute z-[15] top-2.5 left-2.5 gap-2.5 bg-[rgba(206,212,218,0.4)] p-4 rounded-[3px] border-[2px] border-[#d8d8d8]'>
					<span className='block text-[12px] uppercase text-white leading-[12px] '>
						{type}
					</span>
				</div>
			)}
			<div className={'relative w-full aspect-[670/570]'}>
				<Image
					src={area.images[0]}
					alt={area.location}
					fill
					className='object-cover rounded-[5px]'
				/>
			</div>

			<div className='flex flex-col justify-between py-3'>
				<HaasGroteskText className='text-[32px] leading-[36px] lg:text-[40px] lg:leading-[48px]'>
					{name}
				</HaasGroteskText>
				<span className='text-[22px] '>{area.location}</span>
			</div>
		</div>
	)
}

export { ProjectCard }
