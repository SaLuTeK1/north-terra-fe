'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import React, { FC, useMemo, useRef, useState } from 'react'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useGsapLetsTalkBuild } from '@/hooks/animations/useLetsTalkBuild'
import { useIsMobile } from '@/hooks/useIsMobile'

import { contactsService } from '@/services/contacts.service'

import { EmailIcon } from '@/assets/icons/EmailIcon'
import { InstagramIcon } from '@/assets/icons/InstagramIcon'
import { PhoneIcon } from '@/assets/icons/PhoneIcon'

import { ITalk } from '@/shared/interfaces/lets-talk.interface'
import { baseEmail } from '@/configs/urls'

gsap.registerPlugin(ScrollTrigger)

// ✅ helper: optional string, but if not empty -> validate min length
const optionalText = (min = 2, message = 'Too short') =>
	z
		.string()
		.transform(v => v.trim())
		.refine(v => v.length === 0 || v.length >= min, message)

const LetsTalkSchema = z.object({
	fullName: z.string().trim().min(1, 'Full Name is required'),
	phoneNumber: z
		.string()
		.trim()
		.min(1, 'Phone number is required')
		// легка перевірка, без “супер строгих” масок
		.refine(v => /[0-9]/.test(v), 'Invalid phone number'),
	email: z.string().trim().min(1, 'Email is required').email('Invalid email'),
	address: z.string().trim().min(1, 'Address is required'),
	companyName: optionalText(2, 'Company is too short'),
	message: optionalText(5, 'Message is too short')
})

type LetsTalkValues = z.infer<typeof LetsTalkSchema>

const FIELDS: Array<{
	name: keyof LetsTalkValues
	label: string
	placeholder: string
	required?: boolean
	className?: string
}> = [
	{
		name: 'fullName',
		label: 'Full Name',
		placeholder: 'Full Name',
		required: true
	},
	{
		name: 'phoneNumber',
		label: 'Phone number',
		placeholder: '(905) 760-9895',
		required: true
	},
	{
		name: 'email',
		label: 'Email',
		placeholder: baseEmail,
		required: true
	},
	{
		name: 'address',
		label: 'Address',
		placeholder: '421-A Browes Rd, Concord',
		required: true
	},
	{
		name: 'companyName',
		label: 'Company:',
		placeholder: 'North Terra Construction'
	},
	{
		name: 'message',
		label: 'Message:',
		placeholder: 'Leave your message here'
	}
]

const LetsTalkForm: FC = () => {
	const [isSuccess, setIsSuccess] = useState(false)
	const isMobile = useIsMobile()
	const [error, setError] = useState<string | null>(null)
	const containerRef = useRef<HTMLDivElement | null>(null)
	const sectionRef = useRef<HTMLDivElement | null>(null)
	const formRef = useRef<HTMLFormElement | null>(null)

	useGsapLetsTalkBuild(containerRef, sectionRef, formRef, {
		start: 'top 78%',
		sectionX: 90,
		formX: 90,
		sectionDuration: 0.7,
		formDuration: 0.6,
		fieldsStagger: 0.06
	})

	const defaultValues = useMemo<LetsTalkValues>(
		() => ({
			fullName: '',
			phoneNumber: '',
			email: '',
			address: '',
			companyName: '',
			message: ''
		}),
		[]
	)

	const {
		control,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting }
	} = useForm<LetsTalkValues>({
		resolver: zodResolver(LetsTalkSchema),
		defaultValues,
		mode: 'onSubmit'
	})

	const { mutateAsync, isPending } = useMutation({
		mutationFn: async (payload: ITalk) => {
			await contactsService.create(payload)
		},
		onSuccess: () => {
			setIsSuccess(true)
			setError(null)
			reset(defaultValues)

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

	const submit: SubmitHandler<LetsTalkValues> = async data => {
		setError(null)
		// schema вже trim/transform робить
		await mutateAsync(data as ITalk)
	}

	return (
		<div
			ref={containerRef}
			className='flex flex-col lg:flex-row overflow-hidden bg-white lg:border-none border border-grey rounded-[9px] p-[5px] lg:p-0 '
		>
			<section
				ref={sectionRef}
				className='relative flex flex-col bg-secondary-blue/25 lg:border border-r-0 border-none border-grey rounded-[5px] lg:rounded-none py-[5px] px-8 lg:p-9 lg:w-max'
			>
				<div className='flex flex-col gap-10'>
					<div className='flex flex-col gap-1 lg:gap-2'>
						<span className='text-[32px] text-center lg:text-start lg:text-[44px] lg:font-medium font-grotesk leading-[37px] lg:leading-[52px]'>
							Contact Information
						</span>
						<span className='font-grotesk text-[12px] text-center lg:text-start lg:text-[22px] text-text-light-grey leading-[14px] lg:leading-[25px]'>
							We’re happy to answer your questions and help you
							get started!
						</span>
					</div>

					<div className='flex flex-col gap-2.5 lg:gap-6'>
						<Link
							className='flex flex-col lg:flex-row items-center gap-[5px] lg:gap-4'
							target='_blank'
							href={`mailto:${baseEmail}`}
						>
							<span className='bg-white rounded-full p-[9px] lg:p-3 text-light-main-blue'>
								<EmailIcon size={isMobile ? 18 : 30} />
							</span>
							<span className='font-grotesk text-[18px] leading-[21px] lg:leading-none lg:text-[22px]'>
								{baseEmail}
							</span>
						</Link>

						<Link
							className='flex flex-col lg:flex-row items-center gap-[5px] lg:gap-4'
							target='_blank'
							href='tel:+19057609895'
						>
							<span className='bg-white rounded-full p-3 lg:p-3 text-light-main-blue'>
								<PhoneIcon size={isMobile ? 14 : 30} />
							</span>
							<span className='font-grotesk text-[18px] leading-[34px] lg:leading-none lg:text-[22px]'>
								Office: (905) 760-9895
							</span>
						</Link>

						<Link
							className='flex flex-col lg:flex-row items-center gap-[5px] lg:gap-4'
							target='_blank'
							href='https://www.instagram.com/northterraconstruction/profilecard/?igsh=ZWVqbmp5dmd5YnMw'
						>
							<span className='bg-white rounded-full p-[9px] lg:p-3 text-light-main-blue'>
								<InstagramIcon size={isMobile ? 18 : 30} />
							</span>
							<span className='font-grotesk text-[18px] leading-[34px] lg:leading-none lg:text-[22px]'>
								NorthTerraConstruction
							</span>
						</Link>
					</div>
				</div>
				<div
					className={
						'absolute -z-1 bottom-0 right-5 aspect-square w-[120px] lg:w-[220px]'
					}
				>
					<Image
						src={'/icons/excavate.svg'}
						alt={'excavate'}
						style={{
							objectFit: 'contain'
						}}
						fill
					/>
				</div>
			</section>

			<form
				ref={formRef}
				onSubmit={handleSubmit(submit)}
				className='flex border-white lg:border-[#D8D8D8] border lg:border-l-0 rounded-[9px]   flex-col lg:w-[76.564%] pt-2.5 pb-5 lg:py-[54px] px-[15px] lg:px-6'
			>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-x-[100px] gap-y-2.5 lg:gap-y-9 pb-2.5 lg:pb-9 overflow-auto'>
					{/* Success */}
					{isSuccess && (
						<div className='col-span-2 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded'>
							Message sent successfully!
						</div>
					)}

					{/* Error */}
					{error && (
						<div className='col-span-2 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded'>
							{error}
						</div>
					)}

					{FIELDS.slice(0, 4).map(f => (
						<div key={String(f.name)} className='w-full'>
							<Controller
								control={control}
								name={f.name}
								render={({ field }) => (
									<Input
										{...field}
										label={f.label}
										isRequired={!!f.required}
										className='w-full'
										placeholder={f.placeholder}
									/>
								)}
							/>
							{errors[f.name]?.message && (
								<p className='text-red-400 text-sm'>
									{String(errors[f.name]?.message)}
								</p>
							)}
						</div>
					))}
				</div>

				<div className='flex flex-col gap-2.5 lg:gap-9 pb-8'>
					{FIELDS.slice(4).map(f => (
						<div key={String(f.name)} className='w-full'>
							<Controller
								control={control}
								name={f.name}
								render={({ field }) => (
									<Input
										{...field}
										label={f.label}
										className='w-full'
										placeholder={f.placeholder}
									/>
								)}
							/>
							{errors[f.name]?.message && (
								<p className='text-red-400 text-sm'>
									{String(errors[f.name]?.message)}
								</p>
							)}
						</div>
					))}
				</div>

				<Button
					type='submit'
					disabled={isSubmitting || isPending}
					className='w-full flex items-center justify-center gap-2 capitalize text-[18px] md:text-[30px] leading-[21px] md:leading-[34px]'
				>
					{isSubmitting || isPending ? (
						<>
							<svg
								className='animate-spin h-5 w-5 text-black'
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
						'Send message'
					)}
				</Button>
			</form>
		</div>
	)
}

export { LetsTalkForm }
