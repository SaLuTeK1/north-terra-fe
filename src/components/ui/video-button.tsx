'use client'

import Link from 'next/link'
import { ButtonHTMLAttributes, PropsWithChildren } from 'react'

import { LazyVideo } from '@/components/ui/LazyVideo'

import { cn } from '@/lib/utils'

interface IProps
	extends PropsWithChildren,
		ButtonHTMLAttributes<HTMLButtonElement> {
	className?: string
	isLoading?: boolean
	link?: string
	video: string
	disabled?: boolean
}

const VideoButton = ({
	link,
	video,
	className,
	isLoading,
	children,
	disabled,
	...rest
}: IProps) => {

	const commonClasses = cn(
		'w-[155px] h-[44px] cursor-pointer relative flex items-center justify-center overflow-hidden rounded-lg transition-opacity',
		disabled && 'opacity-50 pointer-events-none',
		className
	)

	const content = (
		<>
			<LazyVideo
				src={video}
				muted
				playsInline
				className='absolute inset-0 w-full h-full object-cover z-0'
				preload="metadata"
			/>
			<span className='relative z-10 flex items-center gap-2'>
				{isLoading ? 'Loading...' : children}
			</span>
		</>
	)

	if (link) {
		return (
			<Link
				href={link}
				className={commonClasses}
				aria-disabled={disabled}
			>
				{content}
			</Link>
		)
	}

	return (
		<button
			className={commonClasses}
			disabled={disabled}
			{...rest}
		>
			{content}
		</button>
	)
}

export { VideoButton }
