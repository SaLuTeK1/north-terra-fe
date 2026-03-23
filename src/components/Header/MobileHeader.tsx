'use client'

import Link from 'next/link'
import React from 'react'

import { EmailIcon } from '@/assets/icons/EmailIcon'

import { cn } from '@/lib/utils'
import { baseEmail } from '@/configs/urls'

type HeaderItem = {
	title: string
	link: string
}

type SocialItem = {
	name: string
	href: string
	icon: React.ReactNode
}

interface Props {
	pathname: string
	activeHash: string
	onNavLinkClick: (link: string) => void
	menuItems: HeaderItem[]
	socials: SocialItem[]
}

const MobileHeader = ({
	pathname,
	activeHash,
	onNavLinkClick,
	menuItems,
	socials
}: Props) => {
	const isActiveItem = (link: string) => {
		if (link === '/') return pathname === '/' && !activeHash
		if (link.startsWith('#')) return activeHash === link
		return pathname.includes(link)
	}

	return (
		<div className='mt-40 lg:hidden relative flex h-full flex-col pb-8 pt-5'>
			<nav className='flex flex-col gap-2.5'>
				{menuItems.map(item => (
					<Link
						key={item.link}
						href={item.link}
						onClick={() => onNavLinkClick(item.link)}
						className={cn(
							'font-grotesk  font-normal text-[32px] uppercase leading-[1.03] text-white',
							isActiveItem(item.link) && 'text-[#1f6cdf]'
						)}
					>
						{item.title}
					</Link>
				))}
			</nav>

			<div className='mt-5 h-px w-full bg-white/60' />

			<div className='mt-5 flex flex-col gap-2 text-white'>
				<span className='font-grotesk text-[22px] mb-2.5 leading-[0.95] uppercase'>
					HQ Address
				</span>
				<span className='!font-grotesk text-[18px] leading-[1.1]'>
					421-A Bowes Rd, <br /> Concord, ON <br /> L4K 1J5
				</span>
			</div>

			<div className='mt-6 flex items-center gap-4'>
				<Link
					className='flex items-center gap-4'
					target='_blank'
					href={`mailto:${baseEmail}`}
				>
					<span className='rounded-full bg-white p-2 text-light-main-blue'>
						<EmailIcon size={18} />
					</span>
				</Link>
				{socials.map(social => (
					<Link
						key={`${social.name}-mobile-social`}
						className='flex items-center gap-4'
						target='_blank'
						href={social.href}
					>
						<span className='rounded-full bg-white p-2 text-light-main-blue'>
							{social.icon}
						</span>
					</Link>
				))}
			</div>
		</div>
	)
}

export default MobileHeader
