import { useEffect, useRef, useState } from 'react'

interface UseLazyLoadOptions {
	rootMargin?: string
	threshold?: number
	once?: boolean
}

export const useLazyLoad = (options: UseLazyLoadOptions = {}) => {
	const { rootMargin = '50px', threshold = 0.1, once = true } = options
	const [isInView, setIsInView] = useState(false)
	const [hasIntersected, setHasIntersected] = useState(false)
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const element = ref.current
		if (!element) return

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsInView(true)
					if (once) {
						setHasIntersected(true)
						observer.unobserve(element)
					}
				} else if (!once) {
					setIsInView(false)
				}
			},
			{
				rootMargin,
				threshold
			}
		)

		observer.observe(element)

		return () => {
			observer.unobserve(element)
		}
	}, [rootMargin, threshold, once])

	return { ref, isInView, hasIntersected }
}
