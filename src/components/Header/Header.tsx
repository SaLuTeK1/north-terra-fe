'use client'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { BurgerButton } from '@/components/Header/BurgerButton'
import { LetTalkBtn } from '@/components/Header/LetTalkBtn'
import NavItem from '@/components/Header/NavItem'
import { AvalorText } from '@/components/ui/avalor-text'

import { useBurgerMenu } from '@/hooks/useBurgerMenu'

import logo from '@/assets/images/logo.png'

export const navItems = [
	{ title: 'Services', link: '/services' },
	{ title: 'Projects', link: '/projects' },
	{ title: 'Careers', link: '/careers' },
	{ title: 'Let’s Talk', link: '/lets-talk' }
]

const Header = () => {
	const { isOpen, toggle } = useBurgerMenu()

	return (
		<div
			// ref={blockRef}
			className={'absolute w-full '}
		>
			<header
				className={
					'flex flex-row max-w-max-wrap relative items-center justify-between mx-4 md:w-wrap md:m-auto pt-5 md:pt-[26px] pb-2.5'
				}
			>
				<Link href={'/'} className={'flex items-center gap-4'}>
					<span
						className={
							'flex relative w-[44px] h-[40px] md:w-[60px] md:h-[65px] lg:w-[80px] lg:h-[62px]'
						}
					>
						<Image
							src={logo}
							style={{ objectFit: 'contain' }}
							alt={'logo'}
							fill
						/>
					</span>
					<AvalorText
						className={'text-[14px] md:text-[16px] lg:text-[22px]'}
					>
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
				<BurgerButton
					isOpen={isOpen}
					toggle={toggle}
					className={'flex md:hidden'}
				/>
			</header>
		</div>
	)
}

export default Header
