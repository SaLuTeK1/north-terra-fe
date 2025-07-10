'use client'

import { FC } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

import { FormFileDropzone } from '@/components/shared/DragForm/DragForm'
import { Input } from '@/components/ui/input'
import { VideoButton } from '@/components/ui/video-button'
import { vacanciesService } from '@/services/vacancies.service'

interface IProps {
	className?: string
	vacancyId: string
}

const VacancyFormSchema = z.object({
	firstName: z.string().min(1, 'First name is required'),
	secondName: z.string().min(1, 'Last name is required'),
	email: z.string().email('Invalid email'),
	phoneNumber: z.string().min(1, 'Phone number is required'),
	files: z.array(z.instanceof(File)).min(1, 'At least one file is required')
})

type IVacancyForm = z.infer<typeof VacancyFormSchema>

const VacancyForm: FC<IProps> = ({vacancyId}) => {
	const {
		handleSubmit,
		register,
		control,
		formState: { isValid, errors }
	} = useForm<IVacancyForm>({
		resolver: zodResolver(VacancyFormSchema),
		mode: 'onChange'
	})

	const handleApply = async (data: IVacancyForm) => {
		const formData = new FormData()

		formData.append('firstName', data.firstName)
		formData.append('secondName', data.secondName)
		formData.append('email', data.email)
		formData.append('phoneNumber', data.phoneNumber)

		data.files.forEach((file: File) => {
			formData.append('files', file)
		})

		const res = await vacanciesService.apply(vacancyId, formData)
		console.log(res)
	}

	return (
		<form
			className='bg-main-blue flex flex-col gap-5 z-20 py-5 px-4 md:px-[30px]'
			onSubmit={handleSubmit(handleApply)}
		>
			<span className='font-inter font-semibold text-[16px] md:text-[22px] text-white uppercase mb-1'>
				Apply / additional content
			</span>

			<div className='flex flex-col md:flex-row items-end w-full justify-between gap-5'>
				<div className='w-full'>
					<Input
						isWhite
						label='Full name'
						placeholder='First Name'
						{...register('firstName')}
					/>
					{errors.firstName && (
						<p className='text-red-400 text-sm'>
							{errors.firstName.message}
						</p>
					)}
				</div>
				<div className='w-full'>
					<Input
						isWhite
						placeholder='Last Name'
						{...register('secondName')}
					/>
					{errors.secondName && (
						<p className='text-red-400 text-sm'>
							{errors.secondName.message}
						</p>
					)}
				</div>
			</div>

			<div className='flex flex-col md:flex-row justify-between gap-5'>
				<div className='w-full'>
					<Input
						isWhite
						label='Email'
						placeholder='info@northterra.ca'
						{...register('email')}
					/>
					{errors.email && (
						<p className='text-red-400 text-sm'>
							{errors.email.message}
						</p>
					)}
				</div>
				<div className='w-full'>
					<Input
						isWhite
						label='Phone Number'
						placeholder='(905) 760-9895'
						{...register('phoneNumber')}
					/>
					{errors.phoneNumber && (
						<p className='text-red-400 text-sm'>
							{errors.phoneNumber.message}
						</p>
					)}
				</div>
			</div>

			{/* Dropzone */}
			<span className={'font-inter text-[14px] md:text-[20px] text-white'}>Resume / Cover letter / Additional content</span>
			<Controller
				control={control}
				name='files'
				defaultValue={[]}
				render={({ field }) => (
					<div className='w-full'>
						<FormFileDropzone
							value={field.value}
							onChange={field.onChange}
						/>
						{errors.files && (
							<p className='text-red-400 text-sm mt-2'>
								{errors.files.message}
							</p>
						)}
					</div>
				)}
			/>

			{isValid ? (
				<VideoButton
					video='videos/Buttons/ButtonApplyNow.webm'
					className='w-full h-[55px] shadow-main'
				/>
			) : (
				<div className='w-full bg-gray-500 py-3 rounded text-white text-center'>
					<span className={'font-inter font-light'}>Apply Now</span>
				</div>
			)}
		</form>
	)
}

export { VacancyForm }
