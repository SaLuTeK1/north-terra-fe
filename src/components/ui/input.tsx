import { FC, InputHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string
	className?: string
	isWhite?: boolean
}

const Input: FC<InputProps> = ({ label, className, isWhite, ...props }) => {
	return (
		<div className='flex flex-col gap-4 flex-1'>
			{label && (
				<label
					htmlFor={props.id}
					className={cn(
						'font-inter text-[14px] md:text-[20px]',
						isWhite && 'text-white'
					)}
				>
					{label}
				</label>
			)}
			<input
				className={cn(
					'border border-secondary-grey rounded-[10px] px-4 py-3.5 bg-[#fdfdfd] focus:shadow-[0_0_10px_0_rgba(0,0,0,0.25)] focus:outline-none transition-shadow duration-200',
					className
				)}
				{...props}
			/>
		</div>
	)
}

export { Input }
