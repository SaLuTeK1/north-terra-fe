import Image from 'next/image'
import React, { FC } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

interface IProps {
	url: string
	objectPosition?: string
	text?: string
}

const HeaderImage: FC<IProps> = ({ url, objectPosition, text }: IProps) => {
	return (
		<div className={'relative  h-[300px] w-full'}>
			<div
				className={'absolute w-full top-[-10px]'}
				style={{
					background:
						'linear-gradient(180deg, rgba(253, 252, 246, 100%) 45.42%, rgba(253, 252, 246, 0) 65.61%)',
					zIndex: 22,
					height: '50px'
				}}
			/>
			<Image
				src={url}
				alt={'header image'}
				fill
				style={{
					objectFit: 'cover',
					objectPosition: objectPosition || 'center 20%'
				}}
			/>
			<div className='absolute inset-0 bg-black/20 z-[1]' />
			{text && (
				<HaasGroteskText
					className={
						'absolute w-max z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-medium text-white text-[40px] md:text-[75px]'
					}
				>
					{text}
				</HaasGroteskText>
			)}
			<div
				className={'absolute w-full bottom-[-10px]'}
				style={{
					background:
						'linear-gradient(0deg, rgba(253, 252, 246, 100%) 45.42%, rgba(253, 252, 246, 0) 65.61%)',
					zIndex: 22,
					height: '50px'
				}}
			/>
		</div>
	)
}

export { HeaderImage }
