import Image, { StaticImageData } from 'next/image'
import { FC } from 'react'

import { GeoIcon } from '@/assets/icons/GeoIcon'

import { cn } from '@/lib/utils'

interface IProps {
	item: {
		id: number
		location: string
		image: string | StaticImageData
		url: string
	}
	className?: string
}

const CaseCard: FC<IProps> = ({ item, className }) => {
	const { id, image, location } = item
	return (
		<div
			className={cn(
				'relative rounded-[20px] overflow-hidden shadow-md p-5',
				className
			)}
		>
			{/* Фонове зображення */}
			<Image
				src={image}
				alt={location}
				fill
				style={{ objectFit: 'cover' }}
				priority
			/>

			{/* Номер у верхньому лівому куті */}
			<span className='absolute top-5 left-5 text-white text-sm font-semibold z-10'>
				#{id}
			</span>

			{/* Локація внизу з іконкою */}
			<div className='absolute bottom-5 right-5 text-white text-sm z-10 space-y-1'>
				<div className='flex items-center gap-1'>
					<GeoIcon />
					<span className='uppercase text-xs'>Location</span>
				</div>
				<div className='font-semibold leading-tight'>{location}</div>
			</div>
		</div>
	)
}

export { CaseCard }
