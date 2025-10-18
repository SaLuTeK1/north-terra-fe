'use client'

import React, { ReactNode } from 'react'

import { useLazyLoad } from '@/hooks/useLazyLoad'

interface LazyLoadProps {
	children: ReactNode
	className?: string
	rootMargin?: string
	threshold?: number
	once?: boolean
	placeholder?: ReactNode
	fallback?: ReactNode
}

export const LazyLoad: React.FC<LazyLoadProps> = ({
	children,
	className = '',
	rootMargin = '50px',
	threshold = 0.1,
	once = true,
	placeholder,
	fallback
}) => {
	const { ref, isInView, hasIntersected } = useLazyLoad({
		rootMargin,
		threshold,
		once
	})

	if (fallback && !isInView && hasIntersected) {
		return <div className={className}>{fallback}</div>
	}

	return (
		<div ref={ref} className={className}>
			{isInView ? children : placeholder}
		</div>
	)
}
