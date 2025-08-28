'use client'

import { FC, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { TextArea } from '@/components/ui/text-area'
import { VideoButton } from '@/components/ui/video-button'

import { ITalk } from '@/shared/interfaces/lets-talk.interface'
import { BASE_URL } from '@/configs/urls'

const LetsTalkForm: FC = () => {
	const [isSuccess, setIsSuccess] = useState(false)
	const [error, setError] = useState<string | null>(null)
	
	const {
		register,
		handleSubmit,
		reset,
		formState: { isSubmitting }
	} = useForm<ITalk>()

	const submit: SubmitHandler<ITalk> = async (data) => {
		try {
			setError(null)
			
			const response = await fetch(`${BASE_URL}/contacts`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(data),
			})

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`)
			}

			const result = await response.json()
			console.log('Success:', result)
			setIsSuccess(true)
			reset()
			
			// Reset success message after 3 seconds
			setTimeout(() => setIsSuccess(false), 3000)
		} catch (err) {
			console.error('Error submitting form:', err)
			setError(err instanceof Error ? err.message : 'Failed to submit form')
		}
	}

	return (
		<div className={'flex-1 aspect-square'}>
			<form
				onSubmit={handleSubmit(submit)}
				className={'flex flex-col justify-between h-full'}
			>
				<div className={'flex flex-col gap-5 pb-5'}>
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
				<VideoButton
					isLoading={isSubmitting}
					disabled={isSubmitting}
					type={'submit'}
					video={'videos/Buttons/ButtonSendAMessage.webm'}
					className={'w-full min-h-[55px]'}
				/>
			</form>
		</div>
	)
}

export { LetsTalkForm }
