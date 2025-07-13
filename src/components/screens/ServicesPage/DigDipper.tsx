'use client'

import React from 'react'

import { CustomAccordion } from '@/components/shared/Accordion/CustomAccordion'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'
import { VideoButton } from '@/components/ui/video-button'

import { useSingleToggle } from '@/hooks/useToggleCard'

import { digDipper } from '@/configs/db'

const DigDipper = () => {
	const { toggle, isActive } = useSingleToggle<number>(1)

	return (
		<div
			className='flex flex-col md:grid md:grid-cols-2 md:gap-[10%] justify-between mb-[50px] lg:mb-[100px]'
		>
			<div className={'flex w-full flex-col gap-5'}>
				<HaasGroteskText className='text-[40px] lg:text-[55px] font-medium'>
					Let&#39;s Dig dipper
				</HaasGroteskText>
				<p className='text-[14px] md:text-[16px] lg:text-[20px] mb-4 lg:mb-0 font-inter font-medium text-maingrey'>
					Every project is unique — but our process is always precise.
					Explore each stage of our work in detail.
				</p>
				<VideoButton
					link={'/'}
					className={'hidden md:flex w-full h-[55px]'}
					video={'videos/Buttons/ButtonBecameClient.webm'}
				/>
			</div>
			<div className='flex flex-col gap-5'>
				{digDipper.map(i => (
					<CustomAccordion
						key={i.id}
						item={i}
						isActive={isActive(i.id)}
						onToggle={() => toggle(i.id)}
					/>
				))}
			</div>
			<VideoButton
				link={'/'}
				className={'flex mt-6 md:hidden w-full h-[55px]'}
				video={'videos/Buttons/ButtonBecameClient.webm'}
			/>
		</div>
	)
}

export { DigDipper }
