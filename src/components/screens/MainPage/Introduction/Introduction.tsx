import Image from 'next/image'
import React from 'react'

import excavator from '@/assets/icons/Excavator.svg'
import videoImage from '@/assets/images/Video.png'

const Introduction = () => {
	return (
		<div className='w-full h-[80vh] relative overflow-hidden'>
			{/* Image or Video fills absolutely */}
			<div className='absolute z-10 text-white h-full flex flex-col items-center justify-center  gap-6'>
				<div className={'flex flex-row items-center gap-3.5'}>
					<span className={'text-[#d9d9d9] text-[22px]'}>
						Commercial & Residential Work
					</span>
					<span className={'relative w-[40px] h-[30px]'}>
						<Image
							className={'w-[40px] h-[30px]'}
							height={1000}
							width={1000}
							src={excavator}
							alt={'excavator'}
						/>
					</span>
					<span
						className={
							'text-[#d9d9d9] text-[22px] flex items-center gap-1.5'
						}
					>
						Toronto Great
						<span>
							<svg
								width='19'
								height='19'
								viewBox='0 0 19 19'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
							>
								<line
									x1='8.21088'
									y1='0.181223'
									x2='1.21088'
									y2='18.1812'
									stroke='#D9D9D9'
								/>
								<line
									x1='13.2109'
									y1='0.181223'
									x2='6.21088'
									y2='18.1812'
									stroke='#D9D9D9'
									strokeOpacity='0.7'
								/>
								<line
									x1='18.2109'
									y1='0.181223'
									x2='11.2109'
									y2='18.1812'
									stroke='#D9D9D9'
									strokeOpacity='0.1'
								/>
							</svg>
						</span>
						Toronto Area
					</span>
				</div>
				<span className='text-5xl font-bold text-center w-[60%]'>
					We Deliver Excavation, Grading & Remediation Services for
					All Scales of Development
				</span>
			</div>
			<div className={'relative h-[80vh] w-full'}>
				<Image
					src={videoImage}
					alt='Introduction'
					fill
					style={{ objectFit: 'cover' }}
					priority
				/>
			</div>
		</div>
	)
}

export default Introduction
