import { FC } from 'react'

interface IProps {
	size?: number
}

const UpperDotsIcon: FC<IProps> = () => {
	return (
		<svg
			width='78'
			height='60'
			viewBox='0 0 78 60'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M0.144177 59.75L0.144177 42.108C0.144177 37.0985 1.12429 31.9801 3.08452 26.7528C5.04474 21.5256 7.63116 16.5978 10.8438 11.9695C14.0563 7.34114 17.5412 3.47513 21.2983 0.371446L36.6534 9.4375C33.6042 14.2292 31.0994 19.2386 29.1392 24.4659C27.2334 29.6932 26.2805 35.5194 26.2805 41.9446V59.75H0.144177ZM41.3906 59.75V42.108C41.3906 37.0985 42.3707 31.9801 44.331 26.7528C46.2912 21.5256 48.8776 16.5978 52.0902 11.9695C55.3028 7.34114 58.7876 3.47513 62.5447 0.371446L77.8999 9.4375C74.8506 14.2292 72.3459 19.2386 70.3857 24.4659C68.4799 29.6932 67.527 35.5194 67.527 41.9446L67.527 59.75H41.3906Z'
				fill='url(#paint0_linear_456_847)'
			/>
			<defs>
				<linearGradient
					id='paint0_linear_456_847'
					x1='36'
					y1='-2.25'
					x2='36'
					y2='183.75'
					gradientUnits='userSpaceOnUse'
				>
					<stop stopColor='#1E458A' />
					<stop offset='0.382962' stopColor='#4582EE' />
				</linearGradient>
			</defs>
		</svg>
	)
}

export { UpperDotsIcon }
