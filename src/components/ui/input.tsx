import { FC, InputHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string
	className?: string
	isWhite?: boolean
	isRequired?: boolean
}

const Input: FC<InputProps> = ({ label, className, isRequired, isWhite, ...props }) => {
	return (
	  <div className="flex flex-col gap-4 w-full">
		<input
		  id={props.id}
		  className={cn(
			"peer border-b-[2px] font-grotesk placeholder:text-[#5E5E5E]/50 placeholder:text-[22px] border-secondary-grey py-2.5 focus:border-b-black focus:outline-none transition-all duration-200",
			className
		  )}
		  {...props}
		/>
  
		{label && (
		  <label
			htmlFor={props.id}
			className={cn(
			  "order-first font-inter text-[14px] text-black md:text-[20px] peer-focus:text-text-light-grey transition-colors duration-200",
			  isWhite && "text-white"
			)}
		  >
			{label}
			  {isRequired && <span className="text-light-main-blue">*</span>}
		  </label>
		)}
	  </div>
	)
  }
  

export { Input }
