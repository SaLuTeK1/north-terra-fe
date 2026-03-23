'use client'

import React from 'react'

import { LetsTalkForm } from '@/components/screens/LetsTalksPage/LetsTalkForm'
import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import NotableProjects from '@/components/screens/MainPage/NotableProjects/NotableProjects'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { FaQs } from '@/components/shared/FAQs/FAQs'

import { IProject } from '@/shared/interfaces/project.interface'


const MainPage = () => {
	const mockProjects: IProject[] = [
		{
			id: '1',
			name: 'Prologis Halton Hills',
			smallDescription:
				'Full-cycle excavation and site preparation for a 12-floor commercial building in downtown Toronto.',
			type: 'Commercial',
			projectBanner: '/images/projects/project-1-banner.jpg',
			projectDate: '2024-06-12',
			title: 'Heavy Excavation & Foundation Work',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Toronto, ON',
				images: [
					'/images/ProjectsImages/Notable/1n.png',
					'/images/ProjectsImages/Notable/mobile-prologis.png'
				]
			},
			sections: [
				{
					id: '1-1',
					name: 'Project Overview',
					text: 'This project involved large-scale excavation for a commercial complex in the city core. The site required precision work due to nearby infrastructure and limited space.'
				},
				{
					id: '1-2',
					name: 'Challenges',
					text: 'Limited access points and strict urban safety regulations required advanced coordination between engineering and on-site teams.'
				},
				{
					id: '1-3',
					name: 'Outcome',
					text: 'Completed ahead of schedule with optimized soil management and zero safety incidents.'
				}
			]
		},
		{
			id: '2',
			name: 'Amazon Centre',
			smallDescription:
				'Site clearing, grading, and underground utilities installation for a 50-home residential community.',
			type: 'Residential',
			projectBanner: '/images/projects/project-2-banner.jpg',
			projectDate: '2023-09-03',
			title: 'Subdivision Infrastructure Development',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Mississauga, ON',
				images: [
					'/images/ProjectsImages/Notable/2n.png',
					'/images/ProjectsImages/Notable/mobile-amazon.png'
				]
			},
			sections: [
				{
					id: '2-1',
					name: 'Scope of Work',
					text: 'The project included land clearing, grading, stormwater systems, and installation of underground utilities.'
				},
				{
					id: '2-2',
					name: 'Execution',
					text: 'Advanced GPS-controlled machinery was used to ensure precision grading and reduced material waste.'
				},
				{
					id: '2-3',
					name: 'Results',
					text: 'All infrastructure was delivered within 4 months, enabling timely home construction for developers.'
				}
			]
		},
		{
			id: '3',
			name: 'QuadReal Steelcase',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: [
					'/images/ProjectsImages/Notable/3n.png',
					'/images/ProjectsImages/Notable/mobile-quad.png'
				]
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		},
		{
			id: '4',
			name: 'Sonic Condos',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: [
					'/images/ProjectsImages/Notable/4n.png',
					'/images/ProjectsImages/Notable/mobile-sonic.png'
				]
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		},
		{
			id: '5',
			name: 'Connectt Condos',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: [
					'/images/ProjectsImages/Notable/9n.png',
					'/images/ProjectsImages/Notable/mobile-connectt.png'
				]
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		},
		{
			id: '6',
			name: 'Industrial Site Preparation',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: ['/images/ProjectsImages/Notable/5n.png']
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		},
		{
			id: '7',
			name: 'Industrial Site Preparation',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: ['/images/ProjectsImages/Notable/6n.png']
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		},
		{
			id: '8',
			name: 'Industrial Site Preparation',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: ['/images/ProjectsImages/Notable/8n.png']
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		},
		{
			id: '9',
			name: 'Industrial Site Preparation',
			smallDescription:
				'Comprehensive earthworks and foundation excavation for a logistics warehouse facility.',
			type: 'Industrial',
			projectBanner: '/images/projects/project-3-banner.jpg',
			projectDate: '2025-01-18',
			title: 'Warehouse Earthworks & Ground Stabilization',
			createdAt: new Date().toISOString(),
			area: {
				location: 'Vaughan, ON',
				images: ['/images/ProjectsImages/Notable/7n.png']
			},
			sections: [
				{
					id: '3-1',
					name: '',
					text: ''
				},
				{
					id: '3-2',
					name: '',
					text: ''
				},
				{
					id: '3-3',
					name: '',
					text: ''
				}
			]
		}
	]

	return (
		<main className={'h-full'}>
			<Introduction />
			<OurCalculation />
			<OurServices />
			<NotableProjects projects={mockProjects} />
			<div className={'container'}>
				<LetsTalkForm />
			</div>
			<FaQs />
		</main>
	)
}

export default MainPage
