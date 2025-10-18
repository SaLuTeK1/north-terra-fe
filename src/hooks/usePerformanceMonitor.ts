import { useEffect, useRef } from 'react'

interface PerformanceMetrics {
	loadTime: number
	playbackStartTime: number
	errorCount: number
	isLowEndDevice: boolean
}

export const usePerformanceMonitor = (videoId?: string) => {
	const metricsRef = useRef<PerformanceMetrics>({
		loadTime: 0,
		playbackStartTime: 0,
		errorCount: 0,
		isLowEndDevice: false
	})

	useEffect(() => {
		// Log performance metrics (in development)
		if (process.env.NODE_ENV === 'development') {
			console.log(
				`Video Performance Metrics${videoId ? ` for ${videoId}` : ''}:`,
				metricsRef.current
			)
		}

		return () => {
			// Cleanup if needed
		}
	}, [videoId])

	return metricsRef.current
}
