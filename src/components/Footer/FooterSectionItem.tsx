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
		<section>
			<span
				className={
					'font-inter font-semibold text-secondary-grey uppercase text-[14px] md:text-[20px]'
				}
			>
				{title}
			</span>
		</section>
	)
}

export { FooterSectionItem }
