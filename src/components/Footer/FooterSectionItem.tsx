import { FC } from 'react'
import Link from 'next/link'

interface IProps {
	item: {
		title: string
		link: string
	}
}

const FooterSectionItem: FC<IProps> = ({ item }) => {
	const { title, link } = item

	return (
			<Link
				href={link}
				className={
					'flex font-inter font-semibold text-secondary-grey uppercase text-[14px] md:text-[16px] lg:text-[20px]'
				}
			>
				{title}
			</Link>
	)
}

export { FooterSectionItem }
