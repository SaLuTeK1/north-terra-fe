import Image from 'next/image'
import Link from 'next/link'
import React, { FC } from 'react'

import { FooterSectionItem } from '@/components/Footer/FooterSectionItem'
import { FooterSocials } from '@/components/Footer/FooterSocials'
import { AvalorText } from '@/components/ui/avalor-text'

import logo from '@/assets/images/white_logo.png'

import { footerSections } from '@/configs/db'

const Footer: FC = () => {
	return (
		<footer className={'bg-main-blue'}>
			<div
				className={
					'mx-4 lg:w-wrap max-w-max-wrap lg:mx-auto py-5 md:pt-[50px]'
				}
			>
				<section
					className={
						'flex flex-col md:flex-row justify-between items-start border-b pb-4 md:pb-[50px] border-secondary-grey'
					}
				>
					<Link href={'/'} className={'flex items-center gap-4'}>
						<span
							className={
								'flex relative w-[44px] h-[40px] md:w-[80px] md:h-[62px]'
							}
						>
							<Image
								src={logo}
								style={{ objectFit: 'contain' }}
								alt={'logo'}
								fill
							/>
						</span>
						<AvalorText
							className={'text-[14px] md:text-[22px] text-white'}
						>
							North Terra
						</AvalorText>
					</Link>
					<div
						className={
							'grid mt-5 md:mt-0 gap-4 w-full lg:w-auto grid-cols-1 md:grid-cols-4 md:gap-[80px]'
						}
					>
						{footerSections.map((i, index) => (
							<FooterSectionItem key={index} item={i} />
						))}
					</div>
				</section>
				<FooterSocials />
			</div>
		</footer>
	)
}

export { Footer }
