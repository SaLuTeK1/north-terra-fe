import Link from 'next/link'
import React, { FC } from 'react'

import FooterLogo from '@/components/Footer/FooterLogo'
import { FooterSocials } from '@/components/Footer/FooterSocials'
import { AvalorText } from '@/components/ui/avalor-text'

import { EmailIcon } from '@/assets/icons/EmailIcon'

const Footer: FC = () => {
	const navItems = [
		{ title: 'About us', link: '#about' },
		{ title: 'Services', link: '#services' },
		{ title: 'Projects', link: '#projects' },
		{ title: 'Contact Us', link: '#contact' }
	]

	return (
		<footer
			className={'bg-secondary-blue/25 rounded-t-[25px] lg:rounded-none'}
		>
			<div className={'container py-5'}>
				<div
					className={
						'flex lg:hidden flex-col items-center gap-3 justify-center mb-5 border-b border-[#2F2F2F]/40 pb-4 '
					}
				>
					<svg
						width='48'
						height='38'
						viewBox='0 0 48 38'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M0.610602 0C8.34768 0.661197 16.0866 1.32049 23.8237 1.98169C23.6191 3.22049 22.3267 11.9433 28.3091 19.3495C34.6875 27.2459 43.9462 26.9761 45.0187 26.9267C44.346 27.3922 43.6733 27.8596 43.0006 28.3251C41.0772 28.2567 38.3352 28.0059 35.1498 27.1604C31.2045 26.1116 26.1621 24.7721 22.2528 20.2824C21.0135 18.8593 18.9367 16.0264 17.8793 11.4227C18.0214 13.0396 18.4629 15.7148 20.0092 18.5325C21.7829 21.7625 24.0833 23.4972 25.7281 24.7113C30.348 28.1161 35.1593 29.1497 38.1761 29.4898C37.9714 30.1301 37.7649 30.7723 37.5602 31.4126C35.887 31.6368 26.3762 32.7463 18.1029 25.7601C11.3 20.0145 9.60971 12.405 9.2023 10.222C9.25915 12.4107 9.6912 17.7402 13.2821 22.8455C18.8059 30.7039 27.4052 31.7793 28.87 31.937C28.7961 33.1017 28.7203 34.2682 28.6464 35.4329C26.8215 35.5241 16.1833 35.8699 7.90047 27.3903C-2.81926 16.4178 0.407843 0.898696 0.610602 0Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
						<path
							d='M43.7832 29.1403C44.1205 29.1403 45.9131 28.3252 45.9131 28.3252V29.1403H43.7832Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
						<path
							d='M42.9991 30.3083H38.9629V32.7555H42.9991V30.3083Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
						<path
							d='M44.8482 34.2717L43.7832 32.7555L45.915 30.3083L47.3722 32.29L44.8482 34.2717Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
						<path
							d='M40.981 34.272H38.9629V36.3696H40.981V34.272Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
						<path
							d='M34.3646 32.7559H31.0352V36.3696H34.3646V32.7559Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
						<path
							d='M35.1465 37.535L36.1565 38.0005L37.1665 37.535L36.1565 36.3684L35.1465 37.535Z'
							fill='#177AF0'
							fillOpacity='0.6'
						/>
					</svg>

					<AvalorText
						className={'text-[32px] text-[#177AF0]/70 text-center'}
					>
						North Terra
					</AvalorText>
				</div>
				<div className={'flex items-center justify-between'}>
					<Link
						key={`email-footer-social`}
						className={'hidden lg:flex items-center gap-4'}
						target={'_blank'}
						href={'mailto:info@northterra.ca'}
					>
						<span
							className={
								'bg-white rounded-full p-1.5 text-light-main-blue'
							}
						>
							<EmailIcon size={22} />
						</span>
						<span className={'font-grotesk text-[18px]'}>
							info@northterra.ca
						</span>
					</Link>
					<div>
						<nav
							className={
								'flex flex-col lg:flex-row lg:items-center gap-2.5 lg:gap-6'
							}
						>
							{navItems.map(i => (
								<Link
									key={`${i}-${i.title}-footer`}
									href={i.link}
									className={
										'text-[16px] tracking-wider lg:text-[18px] leading-[18px] lg:leading-[34px] uppercase lg:normal-case'
									}
								>
									{i.title}
								</Link>
							))}
						</nav>
					</div>
				</div>

				<div className={'my-6 bg-[#2F2F2F]/40 h-px lg:bg-light-main-blue/60 lg:h-1 w-full'} />
				<div className={'hidden lg:grid place-content-center'}>
					<FooterLogo />
				</div>

				<FooterSocials />
			</div>
		</footer>
	)
}

export { Footer }
