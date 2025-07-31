import type { Metadata } from 'next'
import React from 'react'

import { Footer } from '@/components/Footer/Footer'
import Header from '@/components/Header/Header'
import SmoothScrollLayout from '@/components/layouts/ScrollSmootherLayout'

import './globals.css'

export const metadata:Metadata = {
	title: {
		default: 'North Terra',
		template: '%s | NorthTerra',
	},
	description: 'We Deliver Excavation, Grading & Remediation Services for All Scales of Development',
	keywords: ['NorthTerra', 'Excavation', 'Deliver Excavation', 'Grading', 'Remediation Services'],
	// openGraph: {
	// 	title: 'NorthTerra — Solid Foundations',
	// 	description: 'Професійні інженерні рішення в Канаді.',
	// 	url: 'https://northterra.ca/about',
	// 	siteName: 'NorthTerra',
	// 	images: [
	// 		{
	// 			url: 'https://northterra.ca/og-image.jpg',
	// 			width: 1200,
	// 			height: 630,
	// 			alt: 'Логотип NorthTerra',
	// 		},
	// 	],
	// 	locale: 'uk_UA',
	// 	type: 'website',
	// },
	robots: {
		index: true,
		follow: true,
		nocache: false,
	}
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en'>
			<body className={`antialiased`}>
				<SmoothScrollLayout>
					<Header />
					<div
						style={{
							paddingTop: '100px'
						}}
					>
						{children}
					</div>
					<Footer />
				</SmoothScrollLayout>
			</body>
		</html>
	)
}
