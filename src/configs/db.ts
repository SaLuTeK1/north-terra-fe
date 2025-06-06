import s1 from '@/assets/images/MainPage/OurServices/s1.png'
import s2 from '@/assets/images/MainPage/OurServices/s2.png'
import s3 from '@/assets/images/MainPage/OurServices/s3.png'
import Location from '@/assets/images/project1.png'

//our equip
export const ourEquip = [
	{
		id: 1,
		name: 'caterpillar',
		video: 'videos/AEA/OurEquipment/CaterpillarFinal.mp4'
	},
	{
		id: 2,
		name: 'komatsu',
		video: 'videos/AEA/OurEquipment/KomatsuFinal.mp4'
	},
	{
		id: 3,
		name: 'volvo',
		video: 'videos/AEA/OurEquipment/VolvoFinal.mp4'
	},
	{
		id: 4,
		name: 'johndeere',
		video: 'videos/AEA/OurEquipment/JohnDeereFinal.mp4'
	},
	{
		id: 5,
		name: 'topcon',
		video: 'videos/AEA/OurEquipment/TopconFinal.mp4'
	},
	{
		id: 6,
		name: 'agtech',
		video: 'videos/AEA/OurEquipment/AgtekFinal.mp4'
	}
]

export const cardData = [
	{
		id: '1',
		title: '1001+',
		description:
			'Successfully completed excavation and grading projects across the GTA'
	},
	{
		id: '2',
		title: '1996',
		description: 'Founded — over two decades of earthworks experience'
	},
	{
		id: '3',
		title: '70+',
		description: 'Heavy-duty machines in our fleet for any site size'
	},
	{
		id: '4',
		title: '2+',
		description: 'Union members: LiUNA 506 & Operating Engineers 793'
	},
	{
		id: '5',
		title: '51+',
		description: 'Skilled professionals committed to safe, accurate results'
	}
]

export const ourServices = [
	{
		id: '1',
		title: 'Project Planning',
		description:
			'Site analysis, planning and coordination prepare the site in advance',
		bg: s1
	},
	{
		id: '2',
		title: 'Earthworks Execution',
		description:
			'Excavation, backfilling, and grading progress with precision and safety',
		bg: s2
	},
	{
		id: '3',
		title: 'Final Site Shaping',
		description:
			'Final grading and drainage control prepare the site for follow-up work',
		bg: s3
	}
]

export const ourRecommendations = [
	{
		id: 1,
		name: 'Artem Malyi',
		position: 'Project Manager at Contracting Inc.',
		text: 'We trust them with critical phases. Their on-site coordination, equipment readiness, and professionalism make them a reliable excavation partner.',
		image: {
			id: 1,
			location: '3199 LakeShore Blvd W',
			image: Location,
			url: ''
		}
	},
	{
		id: 2,
		name: 'Artem Malyi',
		position: 'Project Manager at Contracting Inc.',
		text: 'They understand how site prep impacts the bigger picture. North Terra brings technical discipline that makes life easier for everyone downstream.',
		image: {
			id: 2,
			location: '3199 LakeShore Blvd W',
			image: Location,
			url: ''
		}
	},
	{
		id: 3,
		name: 'Artem Malyi',
		position: 'Project Manager at Contracting Inc.',
		text: 'What impressed us most was their ability to think ahead. North Terra’s field team identified grading concerns early and offered practical, well-communicated solutions that kept the entire project moving smoothly.',
		image: {
			id: 3,
			location: '3199 LakeShore Blvd W',
			image: Location,
			url: ''
		}
	}
]

export const footerSections = [
	{
		title: 'Career',
		links: [
			{
				title: 'Opportunities',
				link: ''
			}
		]
	},
	{
		title: 'About us',
		links: [
			{
				title: 'Equipment',
				link: ''
			},
			{
				title: 'Our Values',
				link: ''
			}
		]
	},
	{
		title: 'Services',
		links: [
			{
				title: 'Processes',
				link: ''
			},
			{
				title: 'Cases',
				link: 'FAQ’s'
			}
		]
	},
	{
		title: 'Our Cases',
		links: [
			{
				title: 'Case #1',
				link: ''
			},
			{
				title: 'Case #2',
				link: ''
			},
			{
				title: 'Case #3',
				link: ''
			}
		]
	}
]
