'use client'

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { BurgerButton } from '@/components/Header/BurgerButton'
import { LetTalkBtn } from '@/components/Header/LetTalkBtn'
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
			className={'absolute w-full z-50 bg-white/20'}
		>
			<header
				className={
					'flex flex-row max-w-max-wrap relative  items-center justify-between mx-4 md:w-wrap md:m-auto py-8'
				}
			>
				<Link href={'/'} className={'flex items-center gap-4'}>
					<span
						className={
							'flex relative w-[44px] h-[40px] md:w-[41px] md:h-[32px]'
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
						className={
							'text-white  text-[14px] md:text-[16px] lg:text-[18px]'
						}
					>
						North Terra
					</AvalorText>
				</Link>
				<nav className={'hidden md:flex flex-row gap-7 items-center'}>
					<LetTalkBtn key={navItems[3].title} item={navItems[3]} />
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
