import { useEffect, useRef, useState } from 'react'

export const useHoverVideo = () => {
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

	return { videoRef, handleMouseEnter, handleMouseLeave }
}
