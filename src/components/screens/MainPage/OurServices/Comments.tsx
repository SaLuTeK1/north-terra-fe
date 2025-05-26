import { FC } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { UpperDotsIcon } from '@/assets/icons/UpperDotsIcon'

import { IRecommendation } from '@/shared/interfaces/recommendations.interface'

interface IProps {
	comment: IRecommendation
}

const Comments: FC<IProps> = ({ comment }) => {
	const { name, text, position } = comment

	return (
		<article className={'flex flex-col gap-5 '}>
			<UpperDotsIcon />
			<HaasGroteskText
				style={{
					lineHeight: '55px'
				}}
				className={'text-[55px] font-medium'}
			>
				{name}
			</HaasGroteskText>
			<span
				style={{
					lineHeight: '20px'
				}}
				className={
					'font-inter font-medium text-[20px] w-1/2 text-main-grey'
				}
			>
				{position}
			</span>
			<p className={'font-inter font-medium text-maingrey text-[22px]'}>
				{text}
			</p>
		</article>
	)
}

export { Comments }
