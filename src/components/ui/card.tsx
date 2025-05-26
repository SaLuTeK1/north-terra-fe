import { FC, PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface IProps extends PropsWithChildren {
	className?: string
}

const Card: FC<IProps> = ({ className, children }) => {
	return (
		<div
			className={cn(
				'shadow-[0_0_20px_rgba(0,0,0,0.25)] bg-white rounded-[20px]',
				className
			)}
		>
			{children}
		</div>
	)
}

export { Card }
