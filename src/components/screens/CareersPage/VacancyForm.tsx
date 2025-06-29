import { FC } from 'react'
import { useForm } from 'react-hook-form'

import { Input } from '@/components/ui/input'

import { IVacancyForm } from '@/shared/interfaces/vacancies.interface'

interface IProps {
	className?: string
}

const VacancyForm: FC<IProps> = () => {
	const { handleSubmit, register } = useForm<IVacancyForm>()
	const handleApply = async () => {}

	return (
		<form
			className={'bg-main-blue flex flex-col gap-5 z-20 py-5 px-[30px]'}
			onSubmit={handleSubmit(handleApply)}
		>
			<span
				className={
					'font-inter font-semibold text-[22px] text-white uppercase mb-1'
				}
			>
				Apply / additional content
			</span>
			<div className={'flex items-end w-full justify-between gap-5'}>
				<Input
					isWhite
					className={''}
					label={'Full name'}
					placeholder={'First Name'}
					{...register('firstName')}
				/>
				<Input
					isWhite
					className={''}
					placeholder={'Last Name'}
					{...register('lastName')}
				/>
			</div>
			<div className={'flex flex-row justify-between gap-5'}>
				<Input
					isWhite
					label={'Email'}
					placeholder={'info@northterra.ca'}
					{...register('email')}
				/>
				<Input
					isWhite
					label={'Phone Number'}
					placeholder={'(905) 760-9895'}
					{...register('phoneNumber')}
				/>
			</div>
		</form>
	)
}

export { VacancyForm }
