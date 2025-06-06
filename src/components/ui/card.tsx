import { FC, HTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

interface IProps extends HTMLAttributes<HTMLDivElement> {
	className?: string
}

const Card: FC<IProps> = ({ className, children, ...rest }) => {
	return (
		<div
			className={cn(
				'shadow-[0_0_20px_rgba(0,0,0,0.25)] bg-white rounded-[20px]',
				className
			)}
			{...rest}
		>
			{children}
		</div>
	)
}

export { Card }
