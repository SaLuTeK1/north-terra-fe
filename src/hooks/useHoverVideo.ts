import { useEffect, useRef, useState } from 'react'

export const useHoverVideo = (currentTime?: number) => {
	const videoRef = useRef<HTMLVideoElement>(null)
	const [isHovered, setIsHovered] = useState(false)

	useEffect(() => {
		const vid = videoRef.current
		if (!vid) return

		const handleEnded = () => {
			if (isHovered) {
				if (currentTime !== undefined) {
					vid.currentTime = currentTime
				} else {
					vid.currentTime = 0
				}
				vid.play()
			}
		}

		vid.addEventListener('ended', handleEnded)
		return () => vid.removeEventListener('ended', handleEnded)
	}, [isHovered, currentTime])

	const handleMouseEnter = () => {
		setIsHovered(true)
		const vid = videoRef.current
		if (vid) {
			if (currentTime !== undefined) {
				vid.currentTime = currentTime
			}
			vid.play()
		}
	}

	const handleMouseLeave = () => {
		setIsHovered(false)
	}

	return { videoRef, handleMouseEnter, handleMouseLeave }
}
