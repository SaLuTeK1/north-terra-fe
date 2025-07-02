'use client'

import { useEffect, useState } from 'react'

export const useBurgerMenu = () => {
	const [isOpen, setIsOpen] = useState(false)

	const toggle = () => setIsOpen(prev => !prev)
	const close = () => setIsOpen(false)

	useEffect(() => {
		if (typeof window === 'undefined') return

		if (isOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}

		return () => {
			document.body.style.overflow = ''
		}
	}, [isOpen])

	return { isOpen, toggle, close }
}
