import { FC, PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface IProps extends PropsWithChildren {
	className?: string
}

const CtaButton: FC<IProps> = ({ className, children, ...rest }) => {
	return (
		<button
			{...rest}
			style={{
				boxShadow: '0 4px 15px 0 rgba(30, 69, 138, 0.15)',
				background: 'linear-gradient(187deg, #2b5bb2 0%, #4582ee 100%)'
			}}
			className={cn(
				className,
				'py-4 px-7 rounded-10 text-white flex items-center gap-4'
			)}
		>
			{children}
		</button>
	)
}

export { CtaButton }
