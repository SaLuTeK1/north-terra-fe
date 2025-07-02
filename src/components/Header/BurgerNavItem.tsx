'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { HeaderItem } from '@/components/Header/shared/interfaces/header.item.interface'

import { cn } from '@/lib/utils'

interface IProps {
	item: HeaderItem
	onClose: () => void
}

const BurgerNavItem = ({ item, onClose }: IProps) => {
	const pathname = usePathname()
	const router = useRouter()
	const { title, link } = item

	const isActive = useMemo(() => pathname === link, [pathname, link])

	const handleClick = () => {
		onClose()
		router.push(link)
	}

	return (
		<button
			onClick={handleClick}
			className={cn(
				'px-3.5 py-4.5 font-inter flex items-center justify-between font-semibold rounded-[6px] text-[16px] w-full text-left',
				isActive && 'gradient-bg text-white'
			)}
		>
			{title}
			<svg
				width='26'
				height='15'
				viewBox='0 0 26 15'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
			>
				<path
					d='M25.7071 8.20711C26.0976 7.81658 26.0976 7.18342 25.7071 6.79289L19.3431 0.428932C18.9526 0.0384079 18.3195 0.0384079 17.9289 0.428932C17.5384 0.819456 17.5384 1.45262 17.9289 1.84315L23.5858 7.5L17.9289 13.1569C17.5384 13.5474 17.5384 14.1805 17.9289 14.5711C18.3195 14.9616 18.9526 14.9616 19.3431 14.5711L25.7071 8.20711ZM0 7.5V8.5H25V7.5V6.5H0V7.5Z'
					fill={isActive ? '#ffffff' : '#515151'}
				/>
			</svg>
		</button>
	)
}

export { BurgerNavItem }
