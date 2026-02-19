import { MosaicGallery } from '@/components/screens/ProjectInfoPage/MosaicGallery'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'

import { IProject } from '@/shared/interfaces/project.interface'

export default function ProjectInfoPage({ project }: { project: IProject }) {
	const { title, name, type, sections, projectBanner, projectDate, area } =
		project
	return (
		<div>
			<HeaderImage
				url={projectBanner}
				objectPosition={'center 75%'}
				text={name}
				type={type}
			/>
			<div
				className={
					'container py-8 md:py-[50px] grid grid-cols-1 md:grid-cols-[59.32%_32.2%] justify-between'
				}
			>
				<div className={'flex flex-col gap-6'}>
					<span className={'text-[32px] md:text-[55px]'}>{title}</span>
					<div className={'h-[3px] bg-main-blue w-[80px]'} />
					<div className={'flex flex-col gap-6'}>
						{sections.map(s => (
							<div className={'flex flex-col gap-6'} key={s.id}>
								<span className={'text-[22px] md:text-[40px]'}>{s.name}</span>
								<div
									className='text-[14px] md:text-[22px] [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1'
									dangerouslySetInnerHTML={{ __html: s.text }}
								/>
							</div>
						))}
					</div>
				</div>
				<div className={'hidden md:flex flex-col gap-6'}>
					<span className={'text-[32px] md:text-[55px]'}>Project Details</span>
					<div className={'h-[3px] bg-main-blue w-[80px]'} />
					<div className={'flex flex-col gap-2'}>
						<span className={'text-[40px] leading-[48px]'}>
							Date
						</span>
						<span className={'text-[22px] leading-[25px]'}>
							{projectDate}
						</span>
					</div>
					<div className={'flex flex-col gap-2'}>
						<span className={'text-[40px] leading-[48px]'}>
							Project Type
						</span>
						<span className={'text-[22px] leading-[25px]'}>
							{type}
						</span>
					</div>
				</div>
			</div>

			<div className={'container pb-8 md:py-[50px]'}>
				<MosaicGallery images={area.images} />
			</div>
		</div>
	)
}
