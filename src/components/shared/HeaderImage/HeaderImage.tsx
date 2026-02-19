import Image from 'next/image'
import React, { FC } from 'react'

import { cn } from '@/lib/utils'

interface IProps {
	url: string
	objectPosition?: string
	text?: string
	type?: string
}

const HeaderImage: FC<IProps> = ({
	url,
	objectPosition,
	text,
	type
}: IProps) => {
	return (
		<div className={cn('relative min-h-[280px] md:min-h-[320px] w-full pt-[130px] pb-[130px]', type && 'pb-8')}>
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
			<div
				className={cn(
					"h-full relative z-20 flex flex-col items-center justify-center gap-5 px-4 text-center",
					type ? "justify-end pb-8" : ""
				)}
			>
				{text && (
					<span className="font-medium text-white text-[32px] leading-tight md:text-[70px] md:leading-[84px] max-w-[calc(100vw-32px)]">
            {text}
          </span>
				)}

				{type && (
					<span className="uppercase text-white text-[14px] leading-[16px] md:text-[22px] md:leading-[25px] py-3.5 px-[15px] bg-main-blue rounded-10 border-2 border-grey">
            {type}
          </span>
				)}
			</div>
		</div>
	)
}

export { HeaderImage }
