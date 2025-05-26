import { FC } from 'react'

import { FooterSectionItem } from '@/components/Footer/FooterSectionItem'
import { FooterSocials } from '@/components/Footer/FooterSocials'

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
					<span>NORTH TERRA</span>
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
