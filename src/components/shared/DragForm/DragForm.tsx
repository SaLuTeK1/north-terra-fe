'use client'

import { CloudUpload } from 'lucide-react'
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
			className='border border-dashed w-full h-[250px] flex flex-col justify-center md:justify-start border-main-blue rounded-md p-6 bg-white text-white text-center cursor-pointer transition hover:bg-white/90'
		>
			<input {...getInputProps()} />
			{isDragActive ? (
				<p>Drop the files here ...</p>
			) : (
				<div className='flex justify-center flex-col items-center md:mt-10'>
					<CloudUpload color='#1849d6' size={36} />
					<p className='text-black font-medium'>
						Drag your file(s) or{' '}
						<span className='underline text-[#1849d6]'>browse</span>
					</p>
					<p className='text-sm text-maingrey font-medium'>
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
