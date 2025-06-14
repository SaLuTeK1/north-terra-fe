'use client'

import Link from 'next/link'
import { FC } from 'react'

import { HeaderItem } from '@/components/Header/shared/interfaces/header.item.interface'

import { useHoverVideo } from '@/hooks/useHoverVideo'

interface IProps {
	item: HeaderItem
}

const LetTalkBtn: FC<IProps> = ({ item }) => {
	const { videoRef, handleMouseEnter, handleMouseLeave } = useHoverVideo()

	return (
		<Link
			href={item.link}
			className='w-[155px] h-[44px] cursor-pointer relative flex items-center justify-center overflow-hidden rounded-lg'
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			<video
				ref={videoRef}
				src={'videos/AEA/ConvertedWebm/ButtonLetsTalk.webm'}
				muted
				playsInline
				className='w-full h-full object-cover z-0'
			/>
			<span className='absolute z-10 left-5 font-inter text-[20px] font-medium text-white'>
				Let&#39;s talk
			</span>
		</Link>
	)
}

export { LetTalkBtn }
