'use client'

import { FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { TextArea } from '@/components/ui/text-area'
import { VideoButton } from '@/components/ui/video-button'

import { ITalk } from '@/shared/interfaces/lets-talk.interface'

const LetsTalkForm: FC = () => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { isSubmitting }
	} = useForm<ITalk>()
	const submit: SubmitHandler<ITalk> = data => {
		console.log(data)
		reset()
	}
	return (
		<div className={'flex-1 aspect-square'}>
			<form
				onSubmit={handleSubmit(submit)}
				className={'flex flex-col justify-between h-full'}
			>
				<div className={'flex flex-col gap-5 pb-5'}>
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
					className={'w-full h-[55px]'}
				/>
			</form>
		</div>
	)
}

export { LetsTalkForm }
