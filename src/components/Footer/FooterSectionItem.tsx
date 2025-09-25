'use client'

import { useRouter } from 'next/navigation'
import { FC } from 'react'

interface IProps {
	item: {
		title: string
		link: string
	}
}

const FooterSectionItem: FC<IProps> = ({ item }) => {
	const { title, link } = item
	const router = useRouter()

	const handleClick = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' })
		router.push(link)
	}

	return (
		<button
			onClick={handleClick}
			className={
				'flex font-inter font-semibold transition text-secondary-grey uppercase text-[14px] md:text-[16px] lg:text-[20px] hover:text-secondary-blue cursor-pointer bg-transparent border-none p-0'
			}
		>
			{title}
		</button>
	)
}

export { FooterSectionItem }
