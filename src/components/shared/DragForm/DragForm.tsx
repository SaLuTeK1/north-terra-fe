'use client'

import { FC, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'

interface IProps {
	value: File[]
	onChange: (files: File[]) => void
}

export const FormFileDropzone: FC<IProps> = ({ value, onChange }) => {
	const onDrop = useCallback(
		(acceptedFiles: File[]) => {
			const uniqueFiles = [
				...value,
				...acceptedFiles.filter(
					newFile =>
						!value.some(
							existing =>
								existing.name === newFile.name &&
								existing.size === newFile.size
						)
				)
			]
			onChange(uniqueFiles)
		},
		[onChange, value]
	)

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		accept: {
			'image/*': ['.jpg', '.jpeg', '.png', '.svg'],
			'application/pdf': ['.pdf'],
			'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
				['.docx'],
			'application/msword': ['.doc'],
			'application/zip': ['.zip']
		},
		maxSize: 10 * 1024 * 1024, // 10 MB
		multiple: true
	})

	return (
		<div
			{...getRootProps()}
			className='border border-dashed w-full flex flex-col justify-center md:justify-start border-main-blue rounded-md p-6 bg-white text-white text-center cursor-pointer transition hover:bg-white/90'
		>
			<input {...getInputProps()} />
			{isDragActive ? (
				<p>Drop the files here ...</p>
			) : (
				<div className='flex justify-center flex-col gap-2 items-center'>
					<svg
						width='17'
						height='12'
						viewBox='0 0 17 12'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M13.7063 4.27833C13.2246 1.83458 11.0783 0 8.5 0C6.45292 0 4.675 1.16167 3.78958 2.86167C1.6575 3.08833 0 4.89458 0 7.08333C0 9.42792 1.90542 11.3333 4.25 11.3333H13.4583C15.4133 11.3333 17 9.74667 17 7.79167C17 5.92167 15.5479 4.40583 13.7063 4.27833ZM13.4583 9.91667H4.25C2.68458 9.91667 1.41667 8.64875 1.41667 7.08333C1.41667 5.63125 2.50042 4.42 3.93833 4.27125L4.69625 4.19333L5.05042 3.52042C5.72333 2.22417 7.04083 1.41667 8.5 1.41667C10.3558 1.41667 11.9567 2.73417 12.3179 4.55458L12.5304 5.61708L13.6142 5.695C14.7192 5.76583 15.5833 6.69375 15.5833 7.79167C15.5833 8.96042 14.6271 9.91667 13.4583 9.91667ZM5.66667 6.375H7.47292V8.5H9.52708V6.375H11.3333L8.5 3.54167L5.66667 6.375Z'
							fill='#1849D6'
						/>
					</svg>

					<p className='text-black'>Drag your file(s) or browse</p>
					<p className='text-sm text-maingrey'>
						Max 10 MB per file. Supported: .pdf, .docx, .jpg, .zip
						etc.
					</p>
				</div>
			)}

			{value?.length > 0 && (
				<ul className='mt-3 text-sm text-main-blue text-left'>
					{value.map((file, idx) => (
						<li key={idx}>• {file.name}</li>
					))}
				</ul>
			)}
		</div>
	)
}
