'use client'

import React, { useEffect, useRef } from 'react'

const Introduction = () => {
	const videoRef = useRef<HTMLVideoElement>(null)

	useEffect(() => {
		const videoElement = videoRef.current
		if (!videoElement) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					videoElement.play().catch(() => {})
				} else {
					videoElement.pause()
				}
			},
			{ threshold: 0.2 }
		)

		observer.observe(videoElement)

		return () => {
			observer.unobserve(videoElement)
		}
	}, [])

	return (
		<div className={'relative'}>
			<div
				className={'absolute w-full top-[-10px]'}
				style={{
					background:
						'linear-gradient(180deg, rgba(253, 252, 246, 100%) 45.42%, rgba(253, 252, 246, 0) 65.61%)',
					zIndex: 22,
					height: '50px'
				}}
			/>

			<div className='w-full h-[80vh]  relative overflow-hidden'>
				{/* Текст поверх відео */}
				<div className={'w-full max-w-max-wrap'}>
					<div className='absolute z-10 w-full  text-white h-full flex flex-col items-center justify-center gap-6'>
						<div className='hidden lg:flex flex-row items-center gap-3.5'>
							<span className='text-[#d9d9d9] 3xl:text-[1vw] lg:text-[22px] text-[16px]'>
								Commercial & Residential Work
							</span>
							<span className='relative w-[40px] h-[30px] hidden md:flex'>
								<video
									ref={videoRef}
									src={'videos/Icons/Scoop.webm'}
									muted
									autoPlay
									loop
									playsInline
									className='w-full h-full object-cover z-0'
								/>
							</span>
							<span className='text-[#d9d9d9] 3xl:text-[1vw] lg:text-[22px] text-[16px] flex items-center gap-1.5'>
								Toronto Great
								<svg
									width='19'
									height='19'
									viewBox='0 0 19 19'
									fill='none'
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
								Toronto Area
							</span>
						</div>
						<div className='flex lg:hidden flex-col items-center gap-3.5'>
							<span className='relative hidden md:flex min-h-[30px] min-w-[30px] w-[1.5vw] h-[1.5vw]'>
								<video
									ref={videoRef}
									src={'videos/Icons/Scoop.webm'}
									muted
									autoPlay
									loop
									playsInline
									className='w-full h-full object-cover z-0'
								/>
							</span>
							<span className='text-[#d9d9d9] 3xl:text-[1vw] lg:text-[22px] text-[16px] '>
								Commercial & Residential Work
							</span>
							<span className='text-[#d9d9d9] 3xl:text-[1vw] lg:text-[22px] text-[16px] flex items-center gap-1.5'>
								Toronto
								<svg
									width='19'
									height='19'
									viewBox='0 0 19 19'
									fill='none'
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
								Great Toronto Area
							</span>
						</div>
						<span className='text-[32px] lg:text-5xl 3xl:text-[3vw] font-bold text-center w-full md:w-[60%]'>
							We Deliver Excavation, Grading & Remediation
							Services for All Scales of Development
						</span>
					</div>
				</div>
				{/* Відео */}
				<div className='relative h-[80vh] w-full'>
					<video
						ref={videoRef}
						src={'videos/Home page Video.webm'}
						muted
						autoPlay
						loop
						playsInline
						className='w-full h-full object-cover z-0'
					/>
				</div>
			</div>
			<div
				className={'absolute z-20 w-full bottom-[-10px]'}
				style={{
					background:
						'linear-gradient(0deg, rgba(253, 252, 246, 100%) 45.42%, rgba(253, 252, 246, 0) 65.61%)',
					zIndex: 22,
					height: '50px'
				}}
			/>
		</div>
	)
}

export default Introduction
