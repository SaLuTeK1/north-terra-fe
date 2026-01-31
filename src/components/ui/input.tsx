import { FC, InputHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string
	className?: string
	isWhite?: boolean
}

const Input: FC<InputProps> = ({ label, className, isWhite, ...props }) => {
	return (
	  <div className="flex flex-col gap-4 w-full">
		<input
		  id={props.id}
		  className={cn(
			"peer border-b-[2px] border-secondary-grey py-2.5 focus:border-b-black focus:outline-none transition-all duration-200",
			className
		  )}
		  {...props}
		/>
  
		{label && (
		  <label
			htmlFor={props.id}
			className={cn(
			  "order-first font-inter text-[14px] md:text-[20px] text-text-light-grey peer-focus:text-black transition-colors duration-200",
			  isWhite && "text-white"
			)}
		  >
			{label}
		  </label>
		)}
	  </div>
	)
  }
  

export { Input }
