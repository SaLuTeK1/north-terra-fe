import { Loader } from 'lucide-react'
import { ButtonHTMLAttributes, FC, PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface IProps
	extends PropsWithChildren,
		ButtonHTMLAttributes<HTMLButtonElement> {
	className?: string
	isLoading?: boolean
}

const CtaButton: FC<IProps> = ({ className, children, isLoading, ...rest }) => {
	return (
		<button
			{...rest}
			style={{
				background: 'linear-gradient(187deg, #2b5bb2 0%, #4582ee 100%)'
			}}
			className={cn(
				'py-4 px-7 rounded-[10px] text-white flex items-center gap-2.5 shadow-[0_0_10px_0_rgba(0,0,0,0.25)]',
				className
			)}
		>
			{isLoading ? <Loader className={'animate-spin'} /> : children}
		</button>
	)
}

export { CtaButton }
