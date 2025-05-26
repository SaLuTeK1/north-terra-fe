import Link from 'next/link'
import { FC } from 'react'

interface IProps {
	item: {
		title: string
		links: {
			title: string
			link: string
		}[]
	}
}

const FooterSectionItem: FC<IProps> = ({ item }) => {
	const { title, links } = item

	return (
		<section>
			<span
				className={
					'font-inter font-semibold text-secondary-grey uppercase text-[20px]'
				}
			>
				{title}
			</span>
			<span className={'flex flex-col gap-5 mt-5'}>
				{links.map((link, index) => (
					<Link
						className={
							'text-white font-inter font-medium text-[22px]'
						}
						href={link.link}
						key={index}
					>
						{link.title}
					</Link>
				))}
			</span>
		</section>
	)
}

export { FooterSectionItem }
