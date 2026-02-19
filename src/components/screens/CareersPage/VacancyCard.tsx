'use client'

import { FC } from 'react'

import { VacancyForm } from '@/components/screens/CareersPage/VacancyForm'
import { AccordionContent, AccordionTrigger } from '@/components/ui/accordion'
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
}

const VacancyCard: FC<IProps> = ({ vacancy }) => {
	const { title, extortion, id, benefits, fullDescription } = vacancy

	const isMobile = useIsMobile()

	return (
		<>
			<AccordionTrigger
				className={
					'md:px-[30px] flex gap-5 items-start'
				}
			>
				<div className={'flex flex-col gap-6'}>
					<div
						className={'flex flex-row items-center justify-between'}
					>
						<span className={' text-[18px] md:text-[40px]'}>
							{title}
						</span>
					</div>
					{!isMobile &&
					<div className={'flex flex-wrap gap-4'}>
						{extortion.map((ex, index) => (
							<span
								className={'px-4 py-[13px] text-[22px] leading-[25px] rounded-10 bg-[#CED4DA]/40 border border-[#D8D8D8]'}
								key={`${ex}-${index}-${id}`}
							>
								{ex}
							</span>
						))}
					</div>
					}
				</div>
			</AccordionTrigger>
			<AccordionContent className={'pl-0'}>

					<div className='flex flex-col gap-2 border-y border-main-grey py-5 mb-5'>
						<h3 className='text-[16px] md:text-[40px]'>
							Benefits:
						</h3>
						<div
							dangerouslySetInnerHTML={{ __html: benefits }}
							className='ql-editor text-[16px] md:text-[18px] !p-0 [&_ol]:!pl-0'
						/>
					</div>

					{/* Full Description */}
					<div className='flex flex-col gap-2'>
						<h3 className='text-[16px] md:text-[40px]'>
							Full-Description:
						</h3>
						<div
							className='ql-editor max-w-none text-[16px] md:text-[17px] leading-relaxed '
							dangerouslySetInnerHTML={{
								__html: fullDescription
							}}
						/>
					</div>

				<VacancyForm vacancyId={vacancy.id} />
			</AccordionContent>
		</>
	)
}

export { VacancyCard }
