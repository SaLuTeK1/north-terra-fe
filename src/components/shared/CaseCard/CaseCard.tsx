import Image from 'next/image'
import { FC } from 'react'

import { GeoIcon } from '@/assets/icons/GeoIcon'

import { cn } from '@/lib/utils'
import { ILocation } from '@/shared/interfaces/recommendations.interface'

interface IProps {
	item: ILocation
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
			<Image
				src={image}
				alt={location}
				fill
				style={{ objectFit: 'cover' }}
				priority
			/>

			<span className='absolute top-5 left-5 text-white text-sm font-semibold z-10'>
				#{id}
			</span>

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
