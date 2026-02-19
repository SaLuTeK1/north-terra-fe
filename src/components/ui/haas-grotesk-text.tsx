import localFont from 'next/font/local'
import { CSSProperties, FC, PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface IProps extends PropsWithChildren {
	className?: string
	style?: CSSProperties
}

const grotesk = localFont({
	src: [
		{
			path: '../../assets/fonts/Haas_Grotes_55.otf',
			weight: '400', // normal
			style: 'normal'
		},
		{
			path: '../../assets/fonts/fonnts.com-Neue_Haas_Grotesk_Display_Pro_65_Medium.otf',
			weight: '500', // bold
			style: 'medium'
		}
	]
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
