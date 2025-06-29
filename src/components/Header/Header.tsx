import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { BurgerButton } from '@/components/Header/BurgerButton'
import { LetTalkBtn } from '@/components/Header/LetTalkBtn'
import NavItem from '@/components/Header/NavItem'
import { AvalorText } from '@/components/ui/avalor-text'

import logo from '@/assets/images/logo.png'

const navItems = [
	{ title: 'Services', link: '/services' },
	{ title: 'Projects', link: '/projects' },
	{ title: 'Careers', link: '/careers' },
	{ title: 'Let’s Talk', link: '/lets-talk' }
]

const Header = () => {
	return (
		<div
			className={'absolute w-full'}
			style={{
				background:
					'linear-gradient(180deg, #fff 45.42%, rgba(255, 255, 255, 0) 65.61%)',
				zIndex: 22,
				height: '250px'
			}}
		>
			<header
				className={
					'flex flex-row relative items-center justify-between mx-4 md:wrap md:m-auto pt-5 md:pt-[26px] pb-2.5'
				}
			>
				<Link href={'/'} className={'flex items-center gap-4'}>
					<span
						className={
							'flex relative w-[63px] md:w-[80px] h-[62px]'
						}
					>
						<Image
							src={logo}
							style={{ objectFit: 'contain' }}
							alt={'logo'}
							fill
						/>
					</span>
					<AvalorText className={'text-[14px] md:text-[22px]'}>
						North Terra
					</AvalorText>
				</Link>
				<nav className={'hidden md:flex flex-row gap-7 items-center'}>
					{navItems.map(navItem =>
						navItem.link === '/lets-talk' ? (
							<LetTalkBtn key={navItem.title} item={navItem} />
						) : (
							<NavItem key={navItem.title} item={navItem} />
						)
					)}
				</nav>
				<BurgerButton className={'flex md:hidden'} />
			</header>
		</div>
	)
}

export default Header
