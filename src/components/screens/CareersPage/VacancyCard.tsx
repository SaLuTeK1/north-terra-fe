'use client'

import { FC } from 'react'

import { VacancyForm } from '@/components/screens/CareersPage/VacancyForm'
import { Card } from '@/components/ui/card'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useToggleCard } from '@/hooks/useToggleCard'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'

interface IProps {
	className: string
	vacancy: IVacancy
	isActive: boolean
	onToggle: () => void
}

const VacancyCard: FC<IProps> = ({ vacancy, isActive, onToggle }) => {
	const {
		title,
		smallDescription,
		extortion,
		id,
		benefits,
		fullDescription
	} = vacancy

	const { contentRef, arrowRef } = useToggleCard(isActive)

	return (
		<Card className={'rounded-10 cursor-pointer'}>
			<div
				onClick={onToggle}
				className={'py-5 px-[30px] flex flex-col gap-5 mb-5'}
			>
				<div className={'flex flex-row items-center justify-between'}>
					<HaasGroteskText className={'font-medium text-[35px]'}>
						{title}
					</HaasGroteskText>
					<ArrowIcon className={`fill-[#1E458A]}`} ref={arrowRef} />
				</div>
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
			<div
				ref={contentRef}
				style={{ overflow: 'hidden', height: 0, opacity: 0 }}
			>
				<div className={'py-5 px-[30px]'}>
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
						<div
							className='prose prose-invert max-w-none text-[17px] leading-relaxed'
							dangerouslySetInnerHTML={{ __html: fullDescription }}
						/>
					</div>
				</div>
				<VacancyForm />
			</div>
		</Card>
	)
}

export { VacancyCard }
