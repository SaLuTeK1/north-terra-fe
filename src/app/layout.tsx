import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import 'quill/dist/quill.snow.css';
import React from 'react';



import { Footer } from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import { ReactQueryProvider } from '@/components/providers/ReactQueryProvider';



import './globals.css';





const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const metadata: Metadata = {
	metadataBase: new URL('https://northterra.ca'),
	title: {
		default: 'North Terra',
		template: '%s | NorthTerra'
	},
	description:
		'Excavation, Earthworks, Site Grading, and Remediation services for industrial, commercial, and institutional projects across Toronto & GTA, backed by 30+ years of proven expertise.',
	keywords: [
		'NorthTerra',
		'Excavation',
		'Land Grading',
		'Bulk Excavation',
		'Site Preparation',
		'Trenching',
		'Backfilling',
		'Foundation Excavation',
		'Underground Parking Excavation',
		'Stormwater Management Construction',
		'Earthworks',
		'Siteworks',
		'Industrial Excavation',
		'Commercial Excavation',
		'Groundwork',
		'Site Grading',
		'Remediation Services'
	],
	openGraph: {
		title: 'NorthTerra — Solid Foundations',
		description:
			'Excavation, Earthworks & Grading Services Backed by 30+ Years of Proven Experience',
		url: '/',
		siteName: 'NorthTerra',
		type: 'website',
		locale: 'en_CA',
		images: [
			{
				url: '/images/logo-1200x630.png',
				width: 1200,
				height: 630,
				alt: 'NorthTerra Logo'
			},
			{
				url: '/images/logo-800x418.png',
				width: 800,
				height: 418,
				alt: 'NorthTerra Logo Wide'
			},
			{
				url: '/images/logo-800x800.png',
				width: 800,
				height: 800,
				alt: 'NorthTerra Logo Square'
			},
			{
				url: '/images/logo-280x150.png',
				width: 280,
				height: 150,
				alt: 'NorthTerra Logo Small'
			}
		]
	},
	twitter: {
		card: 'summary_large_image',
		title: 'NorthTerra — Solid Foundations',
		description:
			'Excavation, Earthworks & Grading Services Backed by 30+ Years of Proven Experience',
		images: ['/images/logo-1200x630.png']
	},
	alternates: {
		canonical: '/'
		// languages: { 'en-CA': '/', 'uk-UA': '/uk' }
	},
	manifest: '/site.webmanifest',
	icons: {
		icon: [
			{ url: '/favicon.ico' },
			{
				url: '/favicon-96x96.png',
				sizes: '96x96',
				type: 'image/png'
			},
			{ url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
			{
				url: '/web-app-manifest-192x192.png',
				sizes: '192x192',
				type: 'image/png'
			},
			{
				url: '/web-app-manifest-512x512.png',
				sizes: '512x512',
				type: 'image/png'
			}
		],
		apple: [
			{
				url: '/apple-touch-icon.png',
				sizes: '180x180',
				type: 'image/png'
			}
		]
	},
	robots: { index: true, follow: true, nocache: false }
}

const grotesk = localFont({
	src: [
		{
			path: '../assets/fonts/Haas_Grotes_55.otf',
			weight: '400', // normal
			style: 'normal'
		},
		{
			path: '../assets/fonts/fonnts.com-Neue_Haas_Grotesk_Display_Pro_65_Medium.otf',
			weight: '500', // bold
			style: 'medium'
		}
	],
	variable: '--font-haas-grotesk',
	weight: '400',
	display: 'swap'
})

const grotesk2 = localFont({
	src: [
		{
			path: '../assets/fonts/fonnts.com-Neue_Haas_Grotesk_Display_Pro_65_Medium.otf',
			weight: '400', // bold
			style: 'normal'
		}
	],
	variable: '--font-haas-grotesk2',
	weight: '400',
	display: 'swap'
})

export default function RootLayout({
	children
}: {
	children: React.ReactNode
}) {
	return (
		<html lang='en' className={'scroll-smooth'}>
			<body
				id='app-scroll'
				className={` ${grotesk.variable}  ${grotesk2.variable} antialiased `}
			>
				{GA_ID && (
					<>
						<Script
							id='ga-loader'
							strategy='afterInteractive'
							src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
						/>
						<Script id='ga-config' strategy='afterInteractive'>{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { send_page_view: false });
            `}</Script>
					</>
				)}
				<ReactQueryProvider>
					<Header />
					<div>{children}</div>
					<Footer />
				</ReactQueryProvider>
			</body>
		</html>
	)
}
