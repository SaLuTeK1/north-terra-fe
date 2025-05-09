import React from 'react'

import NavItem from '@/components/Header/NavItem'

const navItems = [
	{ title: 'About us', link: '/about-us' },
	{ title: 'Services', link: '/services' },
	{ title: 'Careers', link: '/careers' },
	{ title: 'Cases', link: '/cases' },
	{ title: 'Let’s Talk', link: '/lets-talk' }
]

const Header = () => {
	return (
		<div
			className={'absolute w-full'}
			style={{
				background:
					'linear-gradient(180deg, #fff 45.42%, rgba(255, 255, 255, 0) 65.61%)',
				zIndex: 21,
				height: '250px'
			}}
		>
			<header
				className={
					'flex flex-row relative justify-between wrap m-auto py-[26px]'
				}
			>
				<div>
					{/*logo*/}
					<span>North Terra</span>
				</div>
				<nav className={'flex flex-row gap-7 items-center'}>
					{navItems.map(navItem => (
						<NavItem key={navItem.title} item={navItem} />
					))}
				</nav>
			</header>
		</div>
	)
}

export default Header
