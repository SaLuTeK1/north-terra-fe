'use client'

import { useEffect, useState } from 'react'

export const useBurgerMenu = () => {
	const [isOpen, setIsOpen] = useState(false)
	const toggle = () => setIsOpen(p => !p)
	const close = () => setIsOpen(false)

	useEffect(() => {
		document.body.style.overflow = isOpen ? 'hidden' : ''
		return () => {
			document.body.style.overflow = ''
		}
	}, [isOpen])

	return { isOpen, toggle, close }
}
