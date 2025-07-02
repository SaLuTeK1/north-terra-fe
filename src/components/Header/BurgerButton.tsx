'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { FC } from 'react'

import { BurgerNavItem } from '@/components/Header/BurgerNavItem'
import { navItems } from '@/components/Header/Header'
import { AvalorText } from '@/components/ui/avalor-text'

import { useBurgerMenu } from '@/hooks/useBurgerMenu'

import logo from '@/assets/images/logo.png'

import { cn } from '@/lib/utils'

interface IProps {
	className?: string
}

const BurgerButton: FC<IProps> = ({ className }) => {
	const { isOpen, toggle } = useBurgerMenu()
	const router = useRouter()

	const onLetsTalk = () => {
		toggle()
		router.push('/lets-talk')
	}

	return (
		<>
			<div
				onClick={toggle}
				className={cn(
					'bg-white z-[51] shadow-main-tf rounded-[5px] flex flex-col justify-between py-2.5 px-[7px] place-content-center aspect-square cursor-pointer transition-all duration-300',
					className
				)}
			>
				<div
					className={cn('burger-line', isOpen && 'burger-top-open')}
				/>
				<div
					className={cn(
						'burger-line',
						isOpen && 'burger-middle-open'
					)}
				/>
				<div
					className={cn(
						'burger-line',
						isOpen && 'burger-bottom-open'
					)}
				/>
			</div>

			<div
				className={cn(
					'burger-overlay',
					isOpen && 'burger-overlay-open'
				)}
			>
				<div className={'flex flex-col justify-between h-full'}>
					<nav className={'flex flex-col'}>
						<Link
							href={'/'}
							className={'flex items-center gap-4 mb-[50px]'}
						>
							<span className='flex relative w-[44px] h-[40px] lg:w-[80px] lg:h-[62px]'>
								<Image
									src={logo}
									style={{ objectFit: 'contain' }}
									alt='logo'
									fill
								/>
							</span>
							<AvalorText className='text-[14px] lg:text-[22px]'>
								North Terra
							</AvalorText>
						</Link>
						<div className={'flex flex-col'}>
							{[{ title: 'Home', link: '/' }, ...navItems].map(
								navItem =>
									navItem.link === '/lets-talk' ? null : (
										<BurgerNavItem
											onClose={toggle}
											key={navItem.title}
											item={navItem}
										/>
									)
							)}
						</div>
					</nav>
					<nav className={'flex flex-col gap-4'}>
						<button
							onClick={onLetsTalk}
							className={
								'py-4 gradient-bg shadow-main-tf grid place-content-center text-white font-inter font-medium rounded-[6px] text-[16px]'
							}
						>
							Let’s Talk
						</button>
						<div className={'flex items-center gap-2.5'}>
							<div
								className={
									'text-main-blue py-4 w-full grid place-content-center border shadow-main-tf font-inter font-medium rounded-[6px] text-[16px]'
								}
							>
								LinkedIn
							</div>
							<div
								className={
									'text-main-blue py-4 w-full grid place-content-center border shadow-main-tf font-inter font-medium rounded-[6px] text-[16px]'
								}
							>
								Instagram
							</div>
						</div>
					</nav>
				</div>
			</div>
		</>
	)
}

export { BurgerButton }
