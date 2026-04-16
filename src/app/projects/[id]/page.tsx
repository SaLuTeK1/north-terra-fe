import ProjectInfoPage from '@/components/screens/ProjectInfoPage/ProjectInfoPage'

import { projectsService } from '@/services/projects.service'

export default async function page({
	params
}: {
	params: Promise<{ id: string }>
}) {
	const { id } = await params

	const { data } = await projectsService.getById(id)

	// const data = {
	// 	id: '1',
	// 	name: 'Downtown Commercial Excavation',
	// 	smallDescription:
	// 		'Full-cycle excavation and site preparation for a 12-floor commercial building in downtown Toronto.',
	// 	type: 'Commercial',
	// 	projectBanner: '/images/home.png',
	// 	projectDate: '2024-06-12',
	// 	title: 'Heavy Excavation & Foundation Work',
	// 	createdAt: new Date().toISOString(),
	// 	area: {
	// 		location: 'Toronto, ON',
	// 		images: [
	// 			'/images/ProjectsImages/Amazon.jpg',
	// 			'/images/ProjectsImages/Connectt.jpg',
	// 			'/images/ProjectsImages/Qual.jpg'
	// 		],
	// 		url: 'https://maps.google.com/?q=Toronto'
	// 	},
	// 	sections: [
	// 		{
	// 			id: '1-1',
	// 			name: 'Project Overview',
	// 			text: 'This project involved large-scale excavation for a commercial complex in the city core. The site required precision work due to nearby infrastructure and limited space.'
	// 		},
	// 		{
	// 			id: '1-2',
	// 			name: 'Challenges',
	// 			text: 'Limited access points and strict urban safety regulations required advanced coordination between engineering and on-site teams.'
	// 		},
	// 		{
	// 			id: '1-3',
	// 			name: 'Outcome',
	// 			text: 'Completed ahead of schedule with optimized soil management and zero safety incidents.'
	// 		}
	// 	]
	// }

	return <ProjectInfoPage project={data} />
}
