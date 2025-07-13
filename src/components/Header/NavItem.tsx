'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { FC, useMemo } from 'react'

import { HeaderItem } from '@/components/Header/shared/interfaces/header.item.interface'

import PenIcon from '@/assets/icons/PenIcon'

import { cn } from '@/lib/utils'

interface Props {
	item: HeaderItem
}

const NavItem: FC<Props> = ({ item }) => {
	const pathname = usePathname()
	const { title, link } = item

	const isActive = useMemo(() => {
		return pathname.includes(link)
	}, [pathname, link])

	const isLetsTalk = title === 'Let’s Talk'

	return (
		<Link
			href={link}
			className={cn(
				isLetsTalk &&
					'border border-secondary-blue py-2.5 px-4 rounded-10 text-secondary-blue flex flex-row items-center gap-2',
				'font-inter text-[1.25rem] md:text-[20px] font-medium',
				isActive && 'gradient-text'
			)}
		>
			{title}
			{isLetsTalk && <PenIcon />}
		</Link>
	)
}

export default NavItem
