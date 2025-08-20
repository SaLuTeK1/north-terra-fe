'use client'

import { FC } from 'react'

import { useIsMobile } from '@/hooks/useIsMobile'

import { EmailIcon } from '@/assets/icons/EmailIcon'
import { GeoIcon } from '@/assets/icons/GeoIcon'
import { InstagramIcon } from '@/assets/icons/InstagramIcon'
import { LinkedInIcon } from '@/assets/icons/LinkedInIcon'
import { PhoneIcon } from '@/assets/icons/PhoneIcon'

const FooterSocials: FC = () => {
	const isPhone = useIsMobile()

	const socials = [
		{
			name: 'LinkedIn',
			icon: <LinkedInIcon size={isPhone ? 23 : 36} />,
			href: 'https://www.linkedin.com/company/north-terra/'
		},
		{
			name: 'Instagram',
			icon: <InstagramIcon size={isPhone ? 23 : 36} />,
			href: 'https://www.instagram.com/northterraconstruction/profilecard/?igsh=ZWVqbmp5dmd5YnMw'
		},
		{
			name: 'Gmail',
			icon: <EmailIcon size={isPhone ? 23 : 36} />,
			href: 'mailto:info@northterra.ca'
		},
		{
			name: '+1 (905) 760-9895',
			icon: <PhoneIcon size={isPhone ? 23 : 36} />,
			href: 'tel:+19057609895'
		}
	]

	return (
		<section
			className={
				'flex flex-col md:flex-row justify-between py-4 md:py-[35px]'
			}
		>
			<div className={'flex flex-col gap-5 py-2.5'}>
				<span
					className={
						'text-secondary-grey font-inter font-semibold uppercase text-[14px] md:text-[20px]'
					}
				>
					Socials
				</span>
				<div
					className={
						'grid grid-cols-2 md:flex md:flex-row items-center gap-5 '
					}
				>
					{socials.map((social, index) => (
						<span
							key={index}
							className='group flex flex-row items-center gap-1 md:gap-2.5 cursor-pointer'
						>
							{/* іконка */}
							<span className='text-white transition group-hover:text-secondary-blue'>
								{social.icon}
							</span>

							{/* посилання */}
							<a
								target='_blank'
								href={social.href}
								className='font-inter transition text-white text-[14px] md:text-[16px] lg:text-[20px] group-hover:text-secondary-blue'
							>
								{social.name}
							</a>
						</span>
					))}
				</div>
			</div>
			<div className={'flex flex-col gap-5 mt-4 md:mt-0'}>
				<span
					className={
						'text-secondary-grey font-inter font-semibold uppercase text-[14px] md:text-[16px] lg:text-[20px]'
					}
				>
					HQ Address
				</span>
				<span className={'flex flex-row items-center gap-2.5'}>
					<GeoIcon size={isPhone ? 23 : 38} />
					<span
						className={
							'font-inter text-white text-[14px] md:text-[16px] lg:text-[20px]'
						}
					>
						421 Bowes Rd, Concord, {!isPhone && <br />} ON L4K 1J5
					</span>
				</span>
			</div>
		</section>
	)
}

export { FooterSocials }
