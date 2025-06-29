'use client'

import { Mail } from 'lucide-react'
import { FC } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import { CtaButton } from '@/components/ui/cta-button'
import { Input } from '@/components/ui/input'
import { TextArea } from '@/components/ui/text-area'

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
		<div className={'flex-1'}>
			<form
				onSubmit={handleSubmit(submit)}
				className={'flex flex-col gap-5'}
			>
				<div className={'flex items-end w-full justify-between gap-5'}>
					<Input
						className={''}
						label={'Full name'}
						placeholder={'First Name'}
						{...register('firstName')}
					/>
					<Input
						className={''}
						placeholder={'Last Name'}
						{...register('lastName')}
					/>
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
				<CtaButton
					isLoading={isSubmitting}
					disabled={isSubmitting}
					type={'submit'}
					className={'w-full flex items-center justify-center'}
				>
					Send a message
					<Mail />
				</CtaButton>
			</form>
		</div>
	)
}

export { LetsTalkForm }
