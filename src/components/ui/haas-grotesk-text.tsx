import localFont from 'next/font/local'
import { CSSProperties, FC, PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface IProps extends PropsWithChildren {
	className?: string
	style?: CSSProperties
}

const grotesk = localFont({
	src: '../../assets/fonts/Haas_Grotes_55.otf'
})

const HaasGroteskText: FC<IProps> = ({
	children,
	className,
	style,
	...rest
}) => {
	return (
		<span
			style={style}
			className={cn(className, grotesk.className)}
			{...rest}
		>
			{children}
		</span>
	)
}

export { HaasGroteskText }
