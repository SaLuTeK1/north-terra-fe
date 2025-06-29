import { FC } from 'react'

import { cn } from '@/lib/utils'

interface IProps {
	className?: string
}

const BurgerButton: FC<IProps> = ({ className }) => {
	return (
		<div
			className={cn(
				'bg-white shadow-main-tf rounded-[5px] flex flex-col justify-between py-2.5 px-[7px] place-content-center aspect-square',
				className
			)}
		>
			<div className={'bg-main-blue w-[21px] h-[2px]'}></div>
			<div className={'bg-main-blue w-[21px] h-[2px]'}></div>
			<div className={'bg-main-blue w-[21px] h-[2px]'}></div>
		</div>
	)
}

export { BurgerButton }
