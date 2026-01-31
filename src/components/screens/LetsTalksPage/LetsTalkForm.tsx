'use client'

import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import React, { FC, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'
import { Input } from '@/components/ui/input'

import { contactsService } from '@/services/contacts.service'

import { EmailIcon } from '@/assets/icons/EmailIcon'

import { ITalk } from '@/shared/interfaces/lets-talk.interface'

const LetsTalkForm: FC = () => {
	const [isSuccess, setIsSuccess] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const {
		register,
		handleSubmit,
		reset,
		formState: { isSubmitting }
	} = useForm<ITalk>()

	const { mutateAsync, isPending } = useMutation({
		mutationFn: async (payload: ITalk) => {
			await contactsService.create(payload)
		},
		onSuccess: () => {
			setIsSuccess(true)
			setError(null)
			reset()

			setTimeout(() => setIsSuccess(false), 3000)
		},
		onError: mutationError => {
			const message =
				mutationError instanceof AxiosError
					? (mutationError.response?.data?.message ??
						mutationError.message)
					: 'Failed to submit form'

			setError(message)
			setIsSuccess(false)
		}
	})

	const submit: SubmitHandler<ITalk> = async data => {
		setError(null)
		await mutateAsync(data)
	}

	return (
		<div className={'flex bg-white rounded-[9px] overflow-hidden '}>
			<section className='flex  flex-col bg-light-main-blue p-8 w-max'>
				<div className='flex flex-col gap-2'>
					<HaasGroteskText
						className='text-[44px]'
						style={{ fontWeight: 500 }}
					>
						Contact Information
					</HaasGroteskText>
					<HaasGroteskText className='text-[22px] text-text-light-grey'>
						We’re happy to answer your questions and help you get
						started!
					</HaasGroteskText>
				</div>
			</section>
			<form
				onSubmit={handleSubmit(submit)}
				className={'flex flex-col w-[57.63%] py-[64px] px-10'}
			>
				<div
					className={
						'grid grid-cols-2 gap-x-[100px] gap-y-[50px] pb-5 overflow-auto'
					}
				>
					{/* Success Message */}
					{isSuccess && (
						<div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded'>
							Message sent successfully!
						</div>
					)}

					{/* Error Message */}
					{error && (
						<div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded'>
							{error}
						</div>
					)}

					<Input
						label={'Full Name'}
						className={'w-full'}
						placeholder={'John Doe'}
						{...register('fullName')}
					/>

					<Input
						label={'Email'}
						placeholder={'info@northterra.ca'}
						{...register('email')}
					/>
					<Input
						label={'Phone number'}
						placeholder={'info@northterra.ca'}
						{...register('phoneNumber')}
					/>
					<Input
						label={'Address'}
						placeholder={'431-A Browes Rd, Concord'}
						{...register('address')}
					/>
				</div>
				<Button
					type='submit'
					disabled={isSubmitting || isPending}
					className='w-full flex items-center justify-center gap-2'
				>
					{isSubmitting || isPending ? (
						<>
							<svg
								className='animate-spin h-5 w-5 text-white'
								xmlns='http://www.w3.org/2000/svg'
								fill='none'
								viewBox='0 0 24 24'
							>
								<circle
									className='opacity-25'
									cx='12'
									cy='12'
									r='10'
									stroke='currentColor'
									strokeWidth='4'
								/>
								<path
									className='opacity-75'
									fill='currentColor'
									d='M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z'
								/>
							</svg>
							Loading...
						</>
					) : (
						'Send a message'
					)}
					<EmailIcon size={24} />
				</Button>
			</form>
		</div>
	)
}

export { LetsTalkForm }
