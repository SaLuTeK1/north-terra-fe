'use client'

import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

import { EmailIcon } from '@/assets/icons/EmailIcon'
import PenIcon from '@/assets/icons/PenIcon'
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
	onCloseMenu: () => void
	onNavLinkClick: (link: string) => void
	onLetsTalk: () => void
	navItems: HeaderItem[]
	navLinks: HeaderItem[]
	socials: SocialItem[]
}

const DesktopHeader = ({
	onCloseMenu,
	onNavLinkClick,
	onLetsTalk,
	navItems,
	navLinks,
	socials
}: Props) => {
	return (
		<div className={'hidden lg:flex flex-col justify-between h-full'}>
			<div className='flex justify-between'>
				<div className='flex h-max gap-[56px]'>
					<nav className='flex flex-col gap-[50px]'>
						{navItems.map(item => (
							<Link
								key={item.link}
								href={item.link}
								onClick={() => onNavLinkClick(item.link)}
								className='text-[28px] uppercase tracking-tight text-white transition-opacity hover:opacity-80 md:text-[70px] md:leading-[80px]'
							>
								{item.title}
							</Link>
						))}
					</nav>
					<nav className='flex flex-col justify-end gap-[50px]'>
						{navLinks.map(item => (
							<Link
								key={item.link}
								href={item.link}
								onClick={onCloseMenu}
								className='text-[28px] uppercase tracking-tight text-white transition-opacity hover:opacity-80 md:text-[70px] md:leading-[80px]'
							>
								{item.title}
							</Link>
						))}
					</nav>
				</div>
				<div className='flex flex-col gap-8 pt-[130px] text-white'>
					<span className='text-[36px]'>Concord, ON</span>
					<div className='flex flex-col gap-1'>
						<span className='text-[22px] leading-[25px]'>
							421-A Bowes Rd, <br /> Concord, ON <br /> L4K 1J5
						</span>
						<span className='text-[22px] leading-[25px]'>
							Tel.:
						</span>
						<span className='text-[22px] leading-[25px]'>
							Fax.: +1 (905) 760-9895
						</span>
					</div>
				</div>
			</div>
			<div className='flex mt-auto items-center gap-[132px]'>
				<div className='flex gap-4 py-3'>
					<Link
						className='flex items-center gap-4'
						target='_blank'
						href={`mailto:${baseEmail}`}
					>
						<span className='rounded-full bg-white p-2.5 text-light-main-blue'>
							<EmailIcon size={24} />
						</span>
					</Link>
					{socials.map(social => (
						<Link
							key={`${social.name}-desktop-social`}
							className='flex items-center gap-4'
							target='_blank'
							href={social.href}
						>
							<span className='rounded-full bg-white p-2.5 text-light-main-blue'>
								{social.icon}
							</span>
						</Link>
					))}
				</div>
				<Button
					onClick={onLetsTalk}
					size='none'
					className='gap-7 px-[78px] py-3.5 text-white'
				>
					<span className='h-fit! text-[36px] leading-[41px]'>
						Let&#39;s Talk
					</span>
					<span className='text-white'>
						<PenIcon size={40} />
					</span>
				</Button>
			</div>
		</div>
	)
}

export default DesktopHeader
