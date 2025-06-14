import localFont from 'next/font/local'
import { CSSProperties, FC, PropsWithChildren } from 'react'

import { cn } from '@/lib/utils'

interface IProps extends PropsWithChildren {
	className?: string
	style?: CSSProperties
}

const avalor = localFont({
	src: [
		{
			path: '../../assets/fonts/fonnts.com-Avalors.ttf',
			weight: '400', // normal
			style: 'normal'
		},
		{
			path: '../../assets/fonts/fonnts.com-Avalors.ttf',
			weight: '500', // bold
			style: 'normal'
		}
	]
})

const AvalorText: FC<IProps> = ({ children, className, style, ...rest }) => {
	return (
		<span
			style={style}
			className={cn(className, avalor.className)}
			{...rest}
		>
			{children}
		</span>
	)
}

export { AvalorText }
