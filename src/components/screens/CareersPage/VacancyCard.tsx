'use client'

import { FC } from 'react'

import { VacancyForm } from '@/components/screens/CareersPage/VacancyForm'
import { Card } from '@/components/ui/card'
import { CtaButton } from '@/components/ui/cta-button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import { useIsMobile } from '@/hooks/useIsMobile'
import { useToggleCard } from '@/hooks/useToggleCard'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { cn } from '@/lib/utils'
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
	const isMobile = useIsMobile()

	return (
		<Card className={'rounded-10 cursor-pointer'}>
			<div
				onClick={onToggle}
				className={'py-5 px-4 md:px-[30px] flex flex-col gap-5 md:mb-5'}
			>
				<div className={'flex flex-row items-center justify-between'}>
					<HaasGroteskText
						className={'font-medium text-[32px] md:text-[35px]'}
					>
						{title}
					</HaasGroteskText>
					<ArrowIcon
						width={isMobile ? 24 : 19}
						className={`fill-[#1E458A]`}
						ref={arrowRef}
					/>
				</div>
				<span
					className={cn(
						'font-inter text-[16px] md:text-[22px] font-medium',
						isActive ? 'line-clamp-none ' : 'line-clamp-2 '
					)}
				>
					{smallDescription}
				</span>
				<div className={'flex flex-wrap gap-5'}>
					{extortion.map((ex, index) => (
						<CtaButton
							className={'px-4 py-[13px] font-inter'}
							key={`${ex}-${index}-${id}`}
						>
							{ex}
						</CtaButton>
					))}
				</div>
			</div>
			<div
				ref={contentRef}
				style={
					isActive
						? { overflow: 'hidden' }
						: {
								overflow: 'hidden',
								height: 0,
								opacity: 0,
								display: 'none'
							}
				}
			>
				<div className={'py-5 px-4 md:px-[30px]'}>
					{benefits?.length > 0 && (
						<div className='flex flex-col gap-2 border-y border-main-grey py-5 mb-5'>
							<h3 className='text-[16px] md:text-[22px] font-semibold font-inter text-main-blue uppercase'>
								Benefits
							</h3>
							<ul className='list-disc list-inside text-[16px] md:text-[18px]'>
								{benefits.map((benefit, index) => (
									<li key={index}>{benefit}</li>
								))}
							</ul>
						</div>
					)}
					{/* Full Description */}
					<div className='flex flex-col gap-2'>
						<h3 className='text-[16px] md:text-[22px] font-semibold font-inter text-main-blue uppercase'>
							Full-Description
						</h3>
						<div
							className='prose prose-invert max-w-none text-[16px] md:text-[17px] leading-relaxed'
							dangerouslySetInnerHTML={{
								__html: fullDescription
							}}
						/>
					</div>
				</div>
				<VacancyForm vacancyId={vacancy.id} />
			</div>
		</Card>
	)
}

export { VacancyCard }
