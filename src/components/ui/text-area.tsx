// TextArea.tsx
import { FC, TextareaHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
	label?: string
	className?: string
}

const TextArea: FC<TextAreaProps> = ({ label, className, ...props }) => {
	return (
		<div className='flex flex-col gap-4 min-h-[175px]'>
			{' '}
			{/* було h-[175px] */}
			{label && (
				<label htmlFor={props.id} className='font-inter text-[20px]'>
					{label}
				</label>
			)}
			<textarea
				className={cn(
					'border border-secondary-grey rounded-[10px] px-4 py-3.5 bg-[#fdfdfd] ' +
						'focus:shadow-[0_0_10px_0_rgba(0,0,0,0.25)] focus:outline-none transition-shadow duration-200 ' +
						'w-full resize-none min-h-[120px] flex-1', // ключове: без h-full, з min-h + flex-1 + resize-none
					className
				)}
				{...props}
			/>
		</div>
	)
}

export { TextArea }
