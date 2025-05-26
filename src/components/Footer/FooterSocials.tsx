import Link from 'next/link'
import { FC } from 'react'

import { EmailIcon } from '@/assets/icons/EmailIcon'
import { GeoIcon } from '@/assets/icons/GeoIcon'
import { InstagramIcon } from '@/assets/icons/InstagramIcon'
import { LinkedInIcon } from '@/assets/icons/LinkedInIcon'
import { PhoneIcon } from '@/assets/icons/PhoneIcon'

const FooterSocials: FC = () => {
	const socials = [
		{
			name: 'LinkedIn',
			icon: <LinkedInIcon />,
			href: ''
		},
		{
			name: 'Instagram',
			icon: <InstagramIcon />,
			href: ''
		},
		{
			name: 'Gmail',
			icon: <EmailIcon />,
			href: ''
		},
		{
			name: '+1 (905) 760-9895',
			icon: <PhoneIcon />,
			href: ''
		}
	]

	return (
		<section className={'flex flex-row justify-between py-[35px]'}>
			<div className={'flex flex-col gap-5 py-2.5'}>
				<span
					className={
						'text-secondary-grey font-inter font-semibold uppercase text-[20px]'
					}
				>
					Socials
				</span>
				<div className={'flex flex-row items-center gap-5'}>
					{socials.map((social, index) => (
						<span
							className={'flex flex-row items-center gap-2.5'}
							key={index}
						>
							{social.icon}
							<Link
								className={'font-inter text-white text-[22px]'}
								href={social.href}
							>
								{social.name}
							</Link>
						</span>
					))}
				</div>
			</div>
			<div className={'flex flex-col gap-5'}>
				<span
					className={
						'text-secondary-grey font-inter font-semibold uppercase text-[20px]'
					}
				>
					HQ Address
				</span>
				<span className={'flex flex-row items-center gap-2.5'}>
					<GeoIcon size={38} />
					<span className={'font-inter text-white text-[22px]'}>
						421 Bowes Rd, Concord, <br /> ON L4K 1J5
					</span>
				</span>
			</div>
		</section>
	)
}

export { FooterSocials }
