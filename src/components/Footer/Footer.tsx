import Link from 'next/link'
import React, { FC } from 'react'

import FooterLogo from '@/components/Footer/FooterLogo'
import { FooterSocials } from '@/components/Footer/FooterSocials'

import { EmailIcon } from '@/assets/icons/EmailIcon'

const Footer: FC = () => {
	const navItems = [
		{ title: 'Home', link: '/' },
		{ title: 'About us', link: '#about' },
		{ title: 'Services', link: '#services' },
		{ title: 'Projects', link: '#projects' },
		{ title: 'Contact Us', link: '#contact' }
	]

	return (
		<footer className={'bg-secondary-blue/25 rounded-t-[25px] lg:rounded-none'}>
			<div className={'container py-5'}>
				<div className={'flex items-center justify-between'}>
					<Link
						key={`email-footer-social`}
						className={'hidden lg:flex items-center gap-4'}
						target={'_blank'}
						href={'mailto:info@northterra.ca'}
					>
						<span className={'bg-white rounded-full p-1.5 text-light-main-blue'}>
							<EmailIcon size={22} />
						</span>
						<span className={'font-grotesk text-[18px]'}>
							info@northterra.ca
						</span>
					</Link>
					<div>
						<nav className={'flex flex-col lg:flex-row lg:items-center gap-2.5 lg:gap-6'}>
							{navItems.map(i => (
								<Link
									key={`${i}-${i.title}-footer`}
									href={i.link}
									className={
										'text-[16px] lg:text-[18px] leading-[18px] lg:leading-[34px] uppercase lg:normal-case'
									}
								>
									{i.title}
								</Link>
							))}
						</nav>
					</div>
				</div>

				<div className={'my-6 bg-light-main-blue/60 h-1 w-full'} />
				<div className={'hidden lg:grid place-content-center'}>
					<FooterLogo />
				</div>

				<FooterSocials />
			</div>
		</footer>
	)
}

export { Footer }
