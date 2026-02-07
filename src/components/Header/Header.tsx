'use client'

import gsap from 'gsap'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { AvalorText } from '@/components/ui/avalor-text'

import logo from '@/assets/images/logo.png'

export const navItems = [
	{ title: 'Home', link: '/' },
	{ title: 'About', link: '#about' },
	{ title: 'Services', link: '#services' },
	{ title: 'Projects', link: '#projects' },
]

export const navLinks = [
	{ title: 'Portfolio', link: '/' },
	{ title: 'CONTACT', link: '/lets-talk' },
	{ title: 'CAREERS', link: '/careers' },
]

const Header = () => {
	const [isOpen, setIsOpen] = React.useState(false)
	const isAnimating = React.useRef(false)

	const headerRef = React.useRef<HTMLElement | null>(null)
	const bgRef = React.useRef<HTMLDivElement | null>(null)
	const navRef = React.useRef<HTMLDivElement | null>(null)

	const topLineRef = React.useRef<HTMLDivElement | null>(null)
	const midLineRef = React.useRef<HTMLDivElement | null>(null)
	const botLineRef = React.useRef<HTMLDivElement | null>(null)

	// Початкові значення для gsap (щоб не було стрибків)
	React.useLayoutEffect(() => {
		if (!bgRef.current || !navRef.current) return

		gsap.set(bgRef.current, { height: 100 })
		gsap.set(navRef.current, { opacity: 0, y: 12, pointerEvents: 'none' })

		// Бургер лінії
		gsap.set([topLineRef.current, midLineRef.current, botLineRef.current], {
			transformOrigin: '50% 50%'
		})
	}, [])

	const openMenu = () => {
		if (!bgRef.current || !navRef.current) return
		if (isAnimating.current) return
		isAnimating.current = true

		setIsOpen(true)

		const tl = gsap.timeline({
			defaults: { ease: 'power3.out' },
			onComplete: () => {
				isAnimating.current = false
				gsap.set(navRef.current!, { pointerEvents: 'auto' })
			}
		})

		// Бургер -> Хрест
		tl.to(midLineRef.current, { opacity: 0, duration: 0.12 }, 0)
		tl.to(topLineRef.current, { y: 10, duration: 0.2 }, 0)
		tl.to(botLineRef.current, { y: -10, duration: 0.2 }, 0)
		tl.to(topLineRef.current, { rotate: 45, duration: 0.22 }, 0.18)
		tl.to(botLineRef.current, { rotate: -45, duration: 0.22 }, 0.18)

		// Розгортання фону (низ хедера “росте” на весь екран)
		tl.to(bgRef.current, { height: '100vh', opacity: 1, duration: 0.5 }, 0)

		// Поява навігації
		tl.to(navRef.current, { opacity: 1, y: 0, duration: 0.28 }, 0.25)
	}

	const closeMenu = () => {
		if (!bgRef.current || !navRef.current) return
		if (isAnimating.current) return
		isAnimating.current = true

		const tl = gsap.timeline({
			defaults: { ease: 'power3.inOut' },
			onComplete: () => {
				isAnimating.current = false
				setIsOpen(false)
				gsap.set(navRef.current!, { pointerEvents: 'none' })
			}
		})

		// Сховати nav
		tl.to(navRef.current, { opacity: 0, y: 10, duration: 0.2 }, 0)

		// Згорнути фон
		tl.to(bgRef.current, { height: 100, duration: 0.45 }, 0.05)

		// Хрест -> бургер
		tl.to(topLineRef.current, { rotate: 0, duration: 0.2 }, 0)
		tl.to(botLineRef.current, { rotate: 0, duration: 0.2 }, 0)
		tl.to(topLineRef.current, { y: 0, duration: 0.2 }, 0.1)
		tl.to(botLineRef.current, { y: 0, duration: 0.2 }, 0.1)
		tl.to(midLineRef.current, { opacity: 1, duration: 0.12 }, 0.18)
	}

	const toggle = () => {
		if (isOpen) closeMenu()
		else openMenu()
	}

	React.useEffect(() => {
		const el = document.getElementById('app-scroll')
		if (!el) return

		const preventWheel = (e: WheelEvent) => e.preventDefault()
		const preventTouch = (e: TouchEvent) => e.preventDefault()

		if (isOpen) {
			el.style.overscrollBehavior = 'none'
			el.style.touchAction = 'none'

			// scrollbar видимий
			el.style.overflowY = 'scroll'
			el.style.scrollbarGutter = 'stable'

			el.addEventListener('wheel', preventWheel, { passive: false })
			el.addEventListener('touchmove', preventTouch, { passive: false })
		} else {
			el.style.overscrollBehavior = ''
			el.style.touchAction = ''
			el.style.overflowY = ''
			el.style.scrollbarGutter = ''

			el.removeEventListener('wheel', preventWheel as any)
			el.removeEventListener('touchmove', preventTouch as any)
		}

		return () => {
			el.removeEventListener('wheel', preventWheel as any)
			el.removeEventListener('touchmove', preventTouch as any)
		}
	}, [isOpen])

	return (
		<div className='fixed top-0 left-0 w-full z-50'>
			{/* Це “плашка”, яка росте вниз на весь екран */}
			<div
				ref={bgRef}
				className='absolute top-0 left-0 w-full overflow-hidden
                   bg-gray-500/20 backdrop-blur-xl
                   border-b border-gray-500/10'
				style={{ height: 80 }}
			>
				{/* Навігація всередині blur overlay */}
				<div className='h-screen relative'>
					<div
						ref={navRef}
						className='container pt-[120px] md:pt-[140px]'
					>
						<nav className='flex flex-col gap-6'>
							{navItems.map(item => (
								<Link
									key={item.link}
									href={item.link}
									onClick={closeMenu}
									className='text-white text-[28px] md:text-[40px] tracking-tight hover:opacity-80 transition-opacity'
								>
									{item.title}
								</Link>
							))}
						</nav>

						{/* маленький бонус — нижній блок */}
						<div className='mt-10 text-white/70 text-sm'>
							© {new Date().getFullYear()} North Terra
						</div>
					</div>
				</div>
			</div>

			{/* Сам header зверху (fixed) */}
			<header
				ref={headerRef}
				className='container relative flex flex-row items-center justify-between py-8'
			>
				<Link
					href='/'
					className='flex items-center gap-4 relative z-[60]'
				>
					<span className='flex relative w-[44px] h-[40px] md:w-[41px] md:h-[32px]'>
						<Image
							src={logo}
							style={{ objectFit: 'contain' }}
							alt='logo'
							fill
						/>
					</span>
					<AvalorText className='text-white text-[14px] md:text-[16px] lg:text-[18px]'>
						North Terra
					</AvalorText>
				</Link>

				<button
					type='button'
					onClick={toggle}
					aria-expanded={isOpen}
					aria-label={isOpen ? 'Close menu' : 'Open menu'}
					className='hidden cursor-pointer md:flex flex-col gap-2 items-center relative z-[60]'
				>
					<div
						ref={topLineRef}
						className='h-0.5 w-8 bg-white rounded-full'
					/>
					<div
						ref={midLineRef}
						className='h-0.5 w-8 bg-white rounded-full'
					/>
					<div
						ref={botLineRef}
						className='h-0.5 w-8 bg-white rounded-full'
					/>
				</button>
			</header>
		</div>
	)
}

export default Header
