import { FC, useEffect, useRef, useState } from 'react'

import { Card } from '@/components/ui/card'

const HoverVideoCard: FC<{
	id: number
	video?: string
	name: string
}> = ({ id, video }) => {
	const videoRef = useRef<HTMLVideoElement>(null)
	const [isHovered, setIsHovered] = useState(false)

	useEffect(() => {
		const vid = videoRef.current
		if (!vid) return

		const handleEnded = () => {
			if (isHovered) {
				vid.currentTime = 0
				vid.play()
			}
		}

		vid.addEventListener('ended', handleEnded)
		return () => vid.removeEventListener('ended', handleEnded)
	}, [isHovered])

	const handleMouseEnter = () => {
		setIsHovered(true)
		videoRef.current?.play()
	}

	const handleMouseLeave = () => {
		setIsHovered(false)
	}

	return (
		<Card
			className='relative overflow-hidden h-[200px] w-full rounded-[10px] flex items-center'
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			<span className='absolute top-5 z-10 left-5 font-inter font-medium text-[20px] text-maingrey'>
				#{id}
			</span>
			<span className='flex justify-center z-0 w-full px-[40px] items-center'>
				<video
					ref={videoRef}
					src={video}
					muted
					playsInline
					className='w-full h-full object-cover rounded-lg'
				/>
			</span>
		</Card>
	)
}

export { HoverVideoCard }
