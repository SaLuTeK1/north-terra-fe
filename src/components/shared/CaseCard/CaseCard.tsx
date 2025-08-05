import Image from 'next/image'
import React, { FC } from 'react'

import { GeoIcon } from '@/assets/icons/GeoIcon'

import { cn } from '@/lib/utils'
import { ILocation } from '@/shared/interfaces/recommendations.interface'

interface IProps {
	item: ILocation
	className?: string
	id?: number
}

const CaseCard: FC<IProps> = ({ item, className, id }) => {
	const { images, location } = item
	return (
		<div
			className={cn(
				'relative rounded-[20px] overflow-hidden shadow-md p-5',
				className
			)}
		>
			<Image
				src={images[0]}
				alt={location}
				fill
				style={{ objectFit: 'cover' }}
				priority
			/>

			<span className='absolute top-5 left-5 text-white text-[20px] font-inter font-semibold z-10'>
				#{id}
			</span>

			<div className='absolute bottom-5 right-5 text-white text-sm z-10 space-y-1 max-w-[150px]'>
				<div className='flex items-center gap-1'>
					<div className={'md:w-[40px] md:h-[40px]'}>
						<video
							src={'videos/Icons/MapPin.webm'}
							muted
							autoPlay
							loop
							playsInline
							className='hidden md:flex w-full h-full object-cover z-0'
						/>
						<div className={'flex md:hidden w-full h-full'}>
							<GeoIcon />
						</div>
					</div>
					<span className='uppercase text-[14px] lg:text-xs text-secondary-grey'>
						Location
					</span>
				</div>
				<div className='font-medium text-[14px] lg:text-[22px]  font-inter'>
					{location}
				</div>
			</div>
		</div>
	)
}

export { CaseCard }
