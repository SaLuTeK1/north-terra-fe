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
			<div className={'wrap mx-auto pt-[50px]'}>
				<section
					className={
						'flex flex-row justify-between items-start border-b pb-[50px] border-secondary-grey'
					}
				>
					<Link href={'/'} className={'flex items-center gap-4'}>
						<span className={'flex relative w-[80px] h-[62px]'}>
							<Image
								src={logo}
								style={{ objectFit: 'contain' }}
								alt={'logo'}
								fill
							/>
						</span>
						<AvalorText className={'text-[22px] text-white'}>
							North Terra
						</AvalorText>
					</Link>
					<div className={'grid grid-cols-4 gap-[80px]'}>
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
