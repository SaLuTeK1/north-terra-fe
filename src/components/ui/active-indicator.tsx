import { FC } from 'react'

import { cn } from '@/lib/utils'

interface IProps {
	isActive?: boolean
	className?: string
}

const ActiveIndicator: FC<IProps> = ({ isActive, className, ...rest }) => {
	return (
		<div
			className={cn(
				'rounded-full aspect-square shadow-[0_0_10px_rgba(0,0,0,0.25)] transition hover:shadow-[0_0_10px_rgba(0,0,0,0.35)]',
				isActive
					? 'bg-[linear-gradient(180deg,#2b5bb2_0%,#4582ee_100%)]'
					: 'bg-white',
				className
			)}
			{...rest}
		></div>
	)
}

export { ActiveIndicator }
