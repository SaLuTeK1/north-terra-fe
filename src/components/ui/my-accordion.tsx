'use client'

import {
	FC,
	ReactNode,
	createContext,
	useContext,
	useEffect,
	useLayoutEffect,
	useRef,
	useState
} from 'react'

import { ArrowIcon } from '@/assets/icons/ArrowIcon'

import { cn } from '@/lib/utils'

interface AccordionContextType {
	openItems: Set<string>
	toggleItem: (value: string) => void
	type: 'single' | 'multiple'
}

const AccordionContext = createContext<AccordionContextType | undefined>(
	undefined
)

interface MyAccordionItemProps {
	value: string
	trigger: ReactNode
	children: ReactNode
	className?: string
}

interface MyAccordionProps {
	children: ReactNode
	type?: 'single' | 'multiple'
	className?: string
	defaultValue?: string | string[]
}

const MyAccordionItem: FC<MyAccordionItemProps> = ({
	value,
	trigger,
	children,
	className
}) => {
	const context = useContext(AccordionContext)
	const contentRef = useRef<HTMLDivElement>(null)
	const [height, setHeight] = useState<number>(0)

	if (!context) {
		throw new Error('MyAccordionItem must be used within MyAccordion')
	}

	const { openItems, toggleItem } = context
	const isOpen = openItems.has(value)

	useLayoutEffect(() => {
		if (contentRef.current) {
			setHeight(contentRef.current.scrollHeight)
		}
	}, [children])

	useEffect(() => {
		const handleResize = () => {
			if (contentRef.current) {
				setHeight(contentRef.current.scrollHeight)
			}
		}

		window.addEventListener('resize', handleResize)
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	return (
		<div className={cn('border-b-[3px] border-black', className)}>
			<button
				type='button'
				onClick={() => toggleItem(value)}
				className='group w-full px-3.5 py-3.5 lg:px-5 lg:py-5 text-left hover:no-underline focus:outline-none focus-visible:ring-0'
			>
				<div className='flex w-full flex-row items-center justify-between'>
					{trigger}
					<span
						className={cn(
							'transition-transform duration-200 ease-out will-change-transform',
							isOpen ? '-rotate-45' : 'rotate-0'
						)}
					>
						<ArrowIcon className='fill-[#1E458A]' />
					</span>
				</div>
			</button>
			<div
				className='overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[height]'
				style={{
					height: isOpen ? `${height}px` : '0px'
				}}
			>
				<div
					ref={contentRef}
					className='pl-[182px]'
				>
					{children}
				</div>
			</div>
		</div>
	)
}

const MyAccordion: FC<MyAccordionProps> = ({
	children,
	type = 'multiple',
	className,
	defaultValue
}) => {
	const getInitialOpenItems = (): Set<string> => {
		if (!defaultValue) return new Set()
		if (type === 'single') {
			return typeof defaultValue === 'string'
				? new Set([defaultValue])
				: new Set()
		}
		return Array.isArray(defaultValue)
			? new Set(defaultValue)
			: new Set([defaultValue])
	}

	const [openItems, setOpenItems] = useState<Set<string>>(getInitialOpenItems)

	const toggleItem = (value: string) => {
		setOpenItems(prev => {
			const newSet = new Set(prev)
			if (type === 'single') {
				if (newSet.has(value)) {
					newSet.clear()
				} else {
					newSet.clear()
					newSet.add(value)
				}
			} else {
				if (newSet.has(value)) {
					newSet.delete(value)
				} else {
					newSet.add(value)
				}
			}
			return newSet
		})
	}

	return (
		<AccordionContext.Provider value={{ openItems, toggleItem, type }}>
			<div className={cn('w-full grid grid-cols-1 gap-5', className)}>
				{children}
			</div>
		</AccordionContext.Provider>
	)
}

export { MyAccordion, MyAccordionItem }
