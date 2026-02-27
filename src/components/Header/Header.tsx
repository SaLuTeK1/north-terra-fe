'use client'

import gsap from 'gsap'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'

import { AvalorText } from '@/components/ui/avalor-text'

import { useIsMobile } from '@/hooks/useIsMobile'

import { InstagramIcon } from '@/assets/icons/InstagramIcon'
import { LinkedInIcon } from '@/assets/icons/LinkedInIcon'
import { PhoneIcon } from '@/assets/icons/PhoneIcon'

import DesktopHeader from './DesktopHeader'
import MobileHeader from './MobileHeader'

export const navItems = [
	{ title: 'Home', link: '/' },
	{ title: 'About', link: '#about' },
	{ title: 'Services', link: '#services' },
	{ title: 'Projects', link: '#projects' }
]

const navLinks = [
	{ title: 'Portfolio', link: '/projects' },
	{ title: 'CONTACT', link: '/lets-talk' },
	{ title: 'CAREERS', link: '/careers' }
]

const mobileMenuItems = [
	{ title: 'HOME', link: '/' },
	{ title: 'ABOUT US', link: '#about' },
	{ title: 'OUR SERVICES', link: '#services' },
	{ title: 'NOTABLE PROJECTS', link: '#projects' },
	{ title: "FAQ'S", link: '#faqs' },
	{ title: 'CONTACT US', link: '/lets-talk' }
]

const SCROLL_THRESHOLD = 10

const Header = () => {
	const [isOpen, setIsOpen] = React.useState(false)
	const [activeHash, setActiveHash] = React.useState('')
	const router = useRouter()
	const pathname = usePathname()
	const isPhone = useIsMobile()

	const isAnimating = React.useRef(false)
	const lastScrollRef = React.useRef(0)
	const isHeaderVisibleRef = React.useRef(true)

	const wrapperRef = React.useRef<HTMLDivElement | null>(null)
	const desktopHeaderRef = React.useRef<HTMLElement | null>(null)
	const bgRef = React.useRef<HTMLDivElement | null>(null)
	const navRef = React.useRef<HTMLDivElement | null>(null)
	const topLineRef = React.useRef<HTMLDivElement | null>(null)
	const midLineRef = React.useRef<HTMLDivElement | null>(null)
	const botLineRef = React.useRef<HTMLDivElement | null>(null)

	const socials = [
		{
			name: '+1 (905) 760-9895',
			icon: <PhoneIcon size={isPhone ? 18 : 24} />,
			href: 'tel:+19057609895'
		},
		{
			name: 'Instagram',
			icon: <InstagramIcon size={isPhone ? 18 : 24} />,
			href: 'https://www.instagram.com/northterraconstruction/profilecard/?igsh=ZWVqbmp5dmd5YnMw'
		},
		{
			name: 'LinkedIn',
			icon: <LinkedInIcon size={isPhone ? 18 : 24} />,
			href: 'https://www.linkedin.com/company/north-terra/'
		}
	]

	React.useEffect(() => {
		const syncHash = () => setActiveHash(window.location.hash || '')
		syncHash()
		window.addEventListener('hashchange', syncHash)
		return () => window.removeEventListener('hashchange', syncHash)
	}, [])

	React.useLayoutEffect(() => {
		if (!bgRef.current || !navRef.current) return

		gsap.set(bgRef.current, { height: isPhone ? 80 : 100 })
		gsap.set(navRef.current, { opacity: 0, y: 12, pointerEvents: 'none' })
		if (wrapperRef.current) gsap.set(wrapperRef.current, { y: '0%' })

		gsap.set([topLineRef.current, midLineRef.current, botLineRef.current], {
			transformOrigin: '50% 50%'
		})
	}, [isPhone])

	const openDesktopMenu = () => {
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

		tl.to(midLineRef.current, { opacity: 0, duration: 0.12 }, 0)
		tl.to(topLineRef.current, { y: isPhone ? 7 : 10, duration: 0.2 }, 0)
		tl.to(botLineRef.current, { y: -10, duration: 0.2 }, 0)
		tl.to(topLineRef.current, { rotate: 45, duration: 0.22 }, 0.18)
		tl.to(botLineRef.current, { rotate: -45, duration: 0.22 }, 0.18)
		tl.to(bgRef.current, { height: '100vh', opacity: 1, duration: 0.5 }, 0)
		tl.to(navRef.current, { opacity: 1, y: 0, duration: 0.28 }, 0.25)
	}

	const closeDesktopMenu = () => {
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

		tl.to(navRef.current, { opacity: 0, y: 10, duration: 0.2 }, 0)
		tl.to(
			bgRef.current,
			{ height: isPhone ? 80 : 100, duration: 0.45 },
			0.05
		)
		tl.to(topLineRef.current, { rotate: 0, duration: 0.2 }, 0)
		tl.to(botLineRef.current, { rotate: 0, duration: 0.2 }, 0)
		tl.to(topLineRef.current, { y: 0, duration: 0.2 }, 0.1)
		tl.to(botLineRef.current, { y: 0, duration: 0.2 }, 0.1)
		tl.to(midLineRef.current, { opacity: 1, duration: 0.12 }, 0.18)
	}

	const openMenu = () => {
		openDesktopMenu()
	}

	const closeMenu = () => {
		closeDesktopMenu()
	}

	const toggle = () => {
		if (isOpen) closeMenu()
		else openMenu()
	}

	const hideHeaderOnAnchorClick = () => {
		const el = wrapperRef.current
		if (!el) return
		gsap.to(el, { y: '-100%', duration: 0.24, ease: 'power2.out' })
		isHeaderVisibleRef.current = false
	}

	const handleNavLinkClick = (link: string) => {
		closeMenu()
		if (link.startsWith('#')) {
			setActiveHash(link)
			hideHeaderOnAnchorClick()
			return
		}
		if (link === '/') setActiveHash('')
	}

	const onLetsTalk = () => {
		closeMenu()
		router.push('/lets-talk')
	}

	React.useEffect(() => {
		const el = document.getElementById('app-scroll')
		if (!el) return

		const preventWheel = (e: WheelEvent) => e.preventDefault()
		const preventTouch = (e: TouchEvent) => e.preventDefault()

		if (isOpen) {
			el.style.overscrollBehavior = 'none'
			el.style.touchAction = 'none'
			el.style.overflowY = 'scroll'
			el.style.scrollbarGutter = 'stable'
			el.addEventListener('wheel', preventWheel, { passive: false })
			el.addEventListener('touchmove', preventTouch, { passive: false })
		} else {
			el.style.overscrollBehavior = ''
			el.style.touchAction = ''
			el.style.overflowY = ''
			el.style.scrollbarGutter = ''
			el.removeEventListener('wheel', preventWheel)
			el.removeEventListener('touchmove', preventTouch)
		}

		return () => {
			el.removeEventListener('wheel', preventWheel)
			el.removeEventListener('touchmove', preventTouch)
		}
	}, [isOpen])

	React.useEffect(() => {
		const el = wrapperRef.current
		if (!el) return

		const showHeader = () => {
			if (isHeaderVisibleRef.current) return
			gsap.to(el, { y: '0%', duration: 0.28, ease: 'power2.out' })
			isHeaderVisibleRef.current = true
		}

		const hideHeader = () => {
			if (!isHeaderVisibleRef.current) return
			gsap.to(el, { y: '-100%', duration: 0.28, ease: 'power2.out' })
			isHeaderVisibleRef.current = false
		}

		lastScrollRef.current = window.scrollY || 0

		const onScroll = () => {
			const current = window.scrollY || 0
			const delta = current - lastScrollRef.current

			if (Math.abs(delta) < SCROLL_THRESHOLD) {
				lastScrollRef.current = current
				return
			}

			if (isOpen) {
				lastScrollRef.current = current
				showHeader()
				return
			}

			if (current > lastScrollRef.current && current > 50) {
				hideHeader()
			} else {
				showHeader()
			}

			lastScrollRef.current = current
		}

		window.addEventListener('scroll', onScroll, { passive: true })
		return () => {
			window.removeEventListener('scroll', onScroll)
			gsap.killTweensOf(el)
		}
	}, [isOpen])

	React.useEffect(() => {
		const el = wrapperRef.current
		if (!el) return

		gsap.to(el, { y: '0%', duration: 0.2, ease: 'power2.out' })
		lastScrollRef.current = window.scrollY || 0
		isHeaderVisibleRef.current = true
		setActiveHash(window.location.hash || '')
		setIsOpen(false)
	}, [pathname])

	return (
		<div ref={wrapperRef} className='fixed left-0 top-0 z-50 w-full'>
			<div className='relative'>
				<div
					ref={bgRef}
					className='absolute left-0 top-0 w-full overflow-hidden border-b border-gray-500/10 bg-gray-500/20 backdrop-blur-xl'
					style={{ height: 100 }}
				>
					<div className='relative h-screen'>
						<div
							ref={navRef}
							className='container flex h-full flex-col justify-between pb-[50px] pt-[80px] lg:pt-[120px] md:pt-[140px]'
						>
							<DesktopHeader
								socials={socials}
								navLinks={navLinks}
								onNavLinkClick={handleNavLinkClick}
								onLetsTalk={onLetsTalk}
								onCloseMenu={closeMenu}
								navItems={navItems}
							/>
							<MobileHeader
								socials={socials}
								activeHash={activeHash}
								pathname={pathname}
								menuItems={mobileMenuItems}
								onNavLinkClick={handleNavLinkClick}
							/>
						</div>
					</div>
				</div>

				<header
					ref={desktopHeaderRef}
					className='container relative flex flex-row items-center justify-between py-8'
				>
					<Link
						href='/'
						className='relative z-[60] flex items-center gap-4'
					>
						<span className='relative flex h-[32px] w-[41px]'>
							<Image
								src='/icons/logo.png'
								style={{ objectFit: 'contain' }}
								alt='logo'
								fill
							/>
						</span>
						<AvalorText className='hidden md:block text-[14px] text-white md:text-[16px] lg:text-[18px]'>
							North Terra
						</AvalorText>
					</Link>

					<button
						type='button'
						onClick={toggle}
						aria-expanded={isOpen}
						aria-label={isOpen ? 'Close menu' : 'Open menu'}
						className='relative z-[60] flex cursor-pointer flex-col items-center gap-2'
					>
						<div
							ref={topLineRef}
							className='h-[2px] md:h-0.5 w-8 rounded-full bg-white'
						/>
						<div
							ref={midLineRef}
							className='h-[2px] md:h-0.5 w-8 rounded-full bg-white'
						/>
						<div
							ref={botLineRef}
							className='h-[2px] md:h-0.5 w-8 rounded-full bg-white'
						/>
					</button>
				</header>
			</div>
		</div>
	)
}

export default Header
