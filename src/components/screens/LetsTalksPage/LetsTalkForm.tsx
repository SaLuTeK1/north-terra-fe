'use client'

import React, { FC, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'

import { Input } from '@/components/ui/input'
import { TextArea } from '@/components/ui/text-area'

import { ITalk } from '@/shared/interfaces/lets-talk.interface'
import { Button } from '@/components/ui/button'
import { EmailIcon } from '@/assets/icons/EmailIcon'
import { contactsService } from '@/services/contacts.service'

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
                                        ? mutationError.response?.data?.message ?? mutationError.message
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
		<div className={'flex-1 aspect-square'}>
			<form
				onSubmit={handleSubmit(submit)}
				className={'flex flex-col justify-between h-full'}
			>
				<div className={'flex flex-col gap-5 pb-5 h-full'}>
					{/* Success Message */}
					{isSuccess && (
						<div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
							Message sent successfully!
						</div>
					)}
					
					{/* Error Message */}
					{error && (
						<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
							{error}
						</div>
					)}

					<div className={'flex flex-col gap-4'}>
						<span className={'lg:flex font-inter text-[20px]'}>
							Full name
						</span>

						<div
							className={
								'flex lg:flex-row flex-col lg:items-end w-full lg:justify-between gap-4'
							}
						>
							<Input
								className={'w-full'}
								placeholder={'First Name'}
								{...register('firstName')}
							/>
							<Input
								className={'w-full'}
								placeholder={'Last Name'}
								{...register('lastName')}
							/>
						</div>
					</div>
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
					<TextArea
						label={'Message'}
						placeholder={'Leave your message here...'}
						{...register('message')}
					/>
				</div>
				{/*<VideoButton*/}
				{/*	isLoading={isSubmitting}*/}
				{/*	disabled={isSubmitting}*/}
				{/*	type={'submit'}*/}
				{/*	video={'videos/Buttons/ButtonSendAMessage.webm'}*/}
				{/*	className={'w-full min-h-[55px]'}*/}
				{/*/>*/}
				<Button
					type="submit"
                                        disabled={isSubmitting || isPending}
                                        className="w-full flex items-center justify-center gap-2"
                                >
                                        {isSubmitting || isPending ? (
                                                <>
                                                        <svg
                                                                className="animate-spin h-5 w-5 text-white"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
							>
								<circle
									className="opacity-25"
									cx="12"
									cy="12"
									r="10"
									stroke="currentColor"
									strokeWidth="4"
								/>
								<path
									className="opacity-75"
									fill="currentColor"
									d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
								/>
							</svg>
							Loading...
						</>
					) : (
						"Send a message"
					)}
					<EmailIcon size={24}/>
				</Button>

			</form>
		</div>
	)
}

export { LetsTalkForm }
