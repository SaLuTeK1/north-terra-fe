'use client'

import React, { useEffect, useRef, useState } from 'react'
import { getVideoPreloadStrategy, isLowEndDevice } from '@/utils/performance'
import Image from 'next/image'

interface LazyVideoProps {
	src: string
	className?: string
	muted?: boolean
	autoPlay?: boolean
	loop?: boolean
	playsInline?: boolean
	preload?: 'none' | 'metadata' | 'auto'
	poster?: string
	onLoad?: () => void
	onError?: () => void
	fallbackImage?: string
	quality?: 'low' | 'medium' | 'high'
}

export const LazyVideo: React.FC<LazyVideoProps> = ({
	src,
	className = '',
	muted = true,
	autoPlay = false,
	loop = false,
	playsInline = true,
	preload = 'none',
	poster,
	onLoad,
	onError,
	fallbackImage
}) => {
	const videoRef = useRef<HTMLVideoElement>(null)
	const containerRef = useRef<HTMLDivElement>(null)
	const [isLoaded, setIsLoaded] = useState(false)
	const [isInView, setIsInView] = useState(false)
	const [hasError, setHasError] = useState(false)

	// Performance optimization: adjust based on device capabilities
	const getOptimizedSrc = (originalSrc: string) => {
		// For low-end devices, you could implement different quality versions
		// For now, we'll use the original but with optimized loading
		return originalSrc
	}

	useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsInView(true)
					// Unobserve after first intersection to save resources
					observer.unobserve(container)
				}
			},
					{
			rootMargin: isLowEndDevice() ? '100px' : '50px', // More margin for low-end devices
			threshold: 0.1
		}
		)

		observer.observe(container)

		return () => {
			observer.unobserve(container)
		}
	}, [])

	useEffect(() => {
		if (!isInView || !videoRef.current) return

		const video = videoRef.current
		const optimizedSrc = getOptimizedSrc(src)

		// Set video source only when in view
		video.src = optimizedSrc

		const handleLoadedData = () => {
			setIsLoaded(true)
			onLoad?.()
		}

		const handleError = () => {
			setHasError(true)
			onError?.()
		}

		const handleCanPlay = () => {
					// Only autoplay if explicitly requested and device can handle it
		if (autoPlay && !isLowEndDevice()) {
			video.play().catch(() => {
				// Autoplay failed, but that's okay
			})
		}
		}

		video.addEventListener('loadeddata', handleLoadedData)
		video.addEventListener('error', handleError)
		video.addEventListener('canplay', handleCanPlay)

		return () => {
			video.removeEventListener('loadeddata', handleLoadedData)
			video.removeEventListener('error', handleError)
			video.removeEventListener('canplay', handleCanPlay)
		}
	}, [isInView, src, autoPlay, onLoad, onError])

	// Show fallback image if there's an error
	if (hasError && fallbackImage) {
		return (
			<div ref={containerRef} className={className}>
				<Image
					fill
					src={fallbackImage}
					alt="Video fallback"
					className="w-full h-full object-cover"
				/>
			</div>
		)
	}

	return (
		<div ref={containerRef} className={className}>
			{!isLoaded && poster && (
				<Image
					fill
					src={poster}
					alt="Video poster"
					className="w-full h-full object-cover"
				/>
			)}
			{isInView && (
				<video
					ref={videoRef}
					className={`w-full h-full object-cover ${!isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
					muted={muted}
					loop={loop}
					playsInline={playsInline}
					preload={preload || getVideoPreloadStrategy()}
					poster={poster}
				/>
			)}
		</div>
	)
}
