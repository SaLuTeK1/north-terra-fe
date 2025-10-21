import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'
import { ImageCarousel } from '@/components/shared/ImageCarousel/ImageCarousel'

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
	const { name, area, smallDescription, fullDescription, showOfDescription } =
		data
	const { contentRef, arrowRef } = useToggleCard(isActive)
	return (
		<div
			onClick={onToggle}
			className={cn(
				'py-5 transition',
				isActive
					? 'border-t-[3px] border-black'
					: 'border-t-[2px] border-maingrey'
			)}
		>
			<div className={'flex items-center justify-between'}>
				<HaasGroteskText
					className={'font-medium text-[40px] md:text-[55px]'}
				>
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
				className={cn(
					'font-inter mt-5 font-medium text-[16px] md:text-[22px] text-maingrey transition-all duration-300 ease-in-out overflow-hidden',
					isActive
						? 'line-clamp-none max-h-[1000px]'
						: 'line-clamp-2 max-h-[60px]'
				)}
			>
				{smallDescription}
			</p>


				<div
					ref={contentRef}
					className='mt-5 font-inter text-[16px] md:text-[22px] text-maingrey prose prose-invert max-w-none'
					dangerouslySetInnerHTML={{ __html: fullDescription + '<br/>' +  showOfDescription }}
				/>

                        <div
                                className={
                                        'relative w-full mt-5 aspect-[350/305] md:aspect-auto md:h-[400px] rounded-10 shadow-[0_0_20px_rgba(0,0,0,0.25)]'
                                }
                        >
                                <ImageCarousel
                                        className='h-full w-full'
                                        images={area.images}
                                        alt={area.location}
                                        imageClassName='rounded-10'
                                        previousClassName='left-5 top-1/2 -translate-y-1/2'
                                        nextClassName='right-5 top-1/2 -translate-y-1/2'
                                        sizes='(min-width: 768px) 400px, 100vw'
                                />
                        </div>
                </div>
        )
}

export { ProjectCard }
