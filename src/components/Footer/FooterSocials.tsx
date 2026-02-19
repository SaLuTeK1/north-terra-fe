'use client'

import { FC } from 'react'

import { useIsMobile } from '@/hooks/useIsMobile'

import { EmailIcon } from '@/assets/icons/EmailIcon'
import { GeoIcon } from '@/assets/icons/GeoIcon'
import { InstagramIcon } from '@/assets/icons/InstagramIcon'
import { LinkedInIcon } from '@/assets/icons/LinkedInIcon'
import { PhoneIcon } from '@/assets/icons/PhoneIcon'
import Link from 'next/link'

const FooterSocials: FC = () => {
	const isPhone = useIsMobile()

	const socials = [
		{
			name: 'LinkedIn',
			icon: <LinkedInIcon size={isPhone ? 23 : 22} />,
			href: 'https://www.linkedin.com/company/north-terra/'
		},
		{
			name: 'Instagram',
			icon: <InstagramIcon size={isPhone ? 23 : 22} />,
			href: 'https://www.instagram.com/northterraconstruction/profilecard/?igsh=ZWVqbmp5dmd5YnMw'
		},
		{
			name: '+1 (905) 760-9895',
			icon: <PhoneIcon size={isPhone ? 23 : 22} />,
			href: 'tel:+19057609895'
		}
	]

	return (
		<section
			className={
				'flex flex-col lg:flex-row mt-3.5 lg:items-center lg:justify-between'
			}
		>
			<span className={'font-grotesk text-[12px] order-1 lg:-order-1'}>© 2026 All rights Reserved</span>
			<div className={'flex items-center gap-6'}>
				{socials.map((social, i)=>
					<Link
						key={`${i}-footer-social`}
						target={'_blank'}
						className={'bg-white rounded-full p-1.5 text-light-main-blue'}
						href={social.href}>
						{social.icon}
					</Link>
				)}
			</div>
		</section>
	)
}

export { FooterSocials }
