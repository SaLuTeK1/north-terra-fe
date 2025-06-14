import { FC } from 'react'

import { Card } from '@/components/ui/card'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'

interface IProps {
	className: string
	vacancy: IVacancy
}

const VacancyCard: FC<IProps> = ({ vacancy }) => {
	const {
		title,
		smallDescription,
		extortion,
		id,
		benefits,
		fullDescription
	} = vacancy
	return (
		<Card className={'rounded-10 py-5 px-[22px]'}>
			<div className={'flex flex-col gap-5 mb-5'}>
				<HaasGroteskText className={'font-medium text-[35px]'}>
					{title}
				</HaasGroteskText>
				<span className={'font-inter text-[22px] font-medium'}>
					{smallDescription}
				</span>
				<div className={'flex gap-5'}>
					{extortion.map((ex, index) => (
						<CtaButton
							className={'px-4 py-[13px] '}
							key={`${ex}-${index}-${id}`}
						>
							{ex}
						</CtaButton>
					))}
				</div>
			</div>
			{benefits?.length > 0 && (
				<div className='flex flex-col gap-2 border-y border-main-grey py-5 mb-5'>
					<h3 className='text-[22px] font-semibold font-inter text-main-blue uppercase'>
						Benefits
					</h3>
					<ul className='list-disc list-inside text-[18px]'>
						{benefits.map((benefit, index) => (
							<li key={index}>{benefit}</li>
						))}
					</ul>
				</div>
			)}
			{/* Full Description */}
			<div className='flex flex-col gap-2'>
				<h3 className='text-[22px] font-semibold font-inter text-main-blue uppercase'>
					Full-Description
				</h3>
				<p className='whitespace-pre-line text-[17px] leading-relaxed'>
					{fullDescription}
				</p>
			</div>
		</Card>
	)
}

export { VacancyCard }
