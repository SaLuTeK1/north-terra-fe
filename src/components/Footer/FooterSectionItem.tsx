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
	const { title } = item

	return (
			<span
				className={
					'flex font-inter font-semibold text-secondary-grey uppercase text-[14px] md:text-[16px] lg:text-[20px]'
				}
			>
				{title}
			</span>
	)
}

export { FooterSectionItem }
