'use client';

import { MapPin } from 'lucide-react';
import Link from 'next/link';
import React, { FC } from 'react';



import { useIsMobile } from '@/hooks/useIsMobile';



import { InstagramIcon } from '@/assets/icons/InstagramIcon';
import { LinkedInIcon } from '@/assets/icons/LinkedInIcon';
import { PhoneIcon } from '@/assets/icons/PhoneIcon';





const FooterSocials: FC = () => {
	const isPhone = useIsMobile()

	const socials = [
		{
			name: 'Google Maps',
			icon: <MapPin size={isPhone ? 23 : 22} />,
			href: 'https://maps.app.goo.gl/8MuDhF9KtBZ4SyWu8'
		},
		{
			name: 'LinkedIn',
			icon: <LinkedInIcon size={isPhone ? 23 : 22} />,
			href: 'https://www.linkedin.com/company/north-terra/'
		},
		{
			name: 'NorthTerraConstruction',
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
			<span
				className={
					'order-3 text-[16px] leading-[18px] lg:hidden mb-2.5'
				}
			>
				HQ ADDRESS
			</span>
			<span className={'font-grotesk text-[12px] order-4 lg:order-1'}>
				© 2026 All rights Reserved
			</span>

			<div
				className={
					'my-6 block order-2 lg:hidden bg-[#2F2F2F]/40 h-px w-full'
				}
			/>

			<div className={'flex items-center gap-6 order-1 lg:order-2'}>
				{socials.map((social, i) => (
					<Link
						key={`${i}-footer-social`}
						target={'_blank'}
						className={
							'bg-white rounded-full p-1.5 text-light-main-blue'
						}
						href={social.href}
					>
						{social.icon}
					</Link>
				))}
			</div>
		</section>
	)
}

export { FooterSocials }
