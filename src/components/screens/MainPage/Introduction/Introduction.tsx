'use client'

import Image from 'next/image'
import React from 'react'

const Introduction = () => {
	return (
		<div className={'relative'}>
			<div className='w-full h-screen  relative overflow-hidden'>
				{/* Текст поверх відео */}
				<div className={'absolute z-10 top-[175px]'}>
					<div className='  md:w-wrap mx-4 md:mx-auto  text-white h-full flex flex-col items-start justify-center gap-6'>
						<span className='text-[32px] lg:text-[70px] 3xl:text-[5vw] font-bold w-full '>
							Excavation, Grading & Remediation Services for All
							Scales of Development
						</span>
					</div>
				</div>
				{/* Відео */}
				<div className='relative h-screen  w-full'>
					<Image
						src={'/images/home.png'}
						alt={`intro `}
						fill
						className='w-full h-full object-cover rounded-lg'
					/>
				</div>
			</div>
		</div>
	)
}

export default Introduction
