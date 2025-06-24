import Location from '@/assets/images/project1.png'

import { IVacancy } from '@/shared/interfaces/vacancies.interface'

export const projects = [
	{
		id: 1,
		title: 'Prologis Halton Hills Industrial Park',
		description: [
			'Building Footprint: 1,300,000 sq ft',
			'Large-volume cut and fill operations',
			'Deep foundation excavation in proximity to existing utilities',
			'Construction of stormwater management pond',
			'Installation of geosynthetic clay liner and weeping tile system'
		],
		area: {
			location: 'Halton Hills, ON',
			image: Location,
			url: ''
		}
	},
	{
		id: 2,
		title: 'Prologis Halton Hills Industrial Park',
		description: [
			'Excavation Volume: 70,000 m³',
			'Bulk excavation for underground parking structure',
			'Detailed excavation of footings and raft slab',
			'Deep excavation for stormwater management tank',
			'Gravel base preparation for slab-on-grade',
			'Executed within tight urban constraints'
		],
		area: {
			location: 'Milton, Ontario',
			image: Location,
			url: ''
		}
	},
	{
		id: 3,
		title: 'Prologis Halton Hills Industrial Park',
		description: [
			'Building Footprint: 1,300,000 sq ft',
			'Pad preparation and footing excavation',
			'Excavation around 3,000+ CMC piles with precision',
			'Detailed excavation of structural footings',
			'Large-volume cut and fill operations',
			'Subgrade preparation for pavement and building slab'
		],
		area: {
			location: 'Markham, Ontario',
			image: Location,
			url: ''
		}
	}
]
//our equip
export const ourEquip = [
	{
		id: 1,
		name: 'caterpillar',
		video: 'videos/AEA/OurEquipment/ConvertedWebm/Caterpillar.webm'
	},
	{
		id: 2,
		name: 'komatsu',
		video: 'videos/AEA/OurEquipment/ConvertedWebm/Kamatsu.webm'
	},
	{
		id: 3,
		name: 'volvo',
		video: 'videos/AEA/OurEquipment/ConvertedWebm/Volvo.webm'
	},
	{
		id: 4,
		name: 'johndeere',
		video: 'videos/AEA/OurEquipment/ConvertedWebm/JohnDeere.webm'
	},
	{
		id: 5,
		name: 'topcon',
		video: 'videos/AEA/OurEquipment/ConvertedWebm/Topcon.webm'
	},
	{
		id: 6,
		name: 'agtech',
		video: 'videos/AEA/OurEquipment/ConvertedWebm/Agtek.webm'
	}
]

export const ourValues = [
	{
		id: 1,
		video: 'videos/AEA/OurValues/ConvertedWebm/Integrity.webm',
		name: 'Integrity',
		description: 'Honest work, clear communication, no shortcuts'
	},
	{
		id: 2,
		video: 'videos/AEA/OurValues/ConvertedWebm/Precision.webm',
		name: 'Precision',
		description: 'Attention to detail at every stage'
	},
	{
		id: 3,
		video: 'videos/AEA/OurValues/ConvertedWebm/Teamwork.webm',
		name: 'Teamwork',
		description: 'Collaboration drives every project’s success'
	},
	{
		id: 6,
		video: 'videos/AEA/OurValues/ConvertedWebm/Excellence.webm',
		name: 'Excellence',
		description: 'Smart planning, smooth execution, zero waste'
	},
	{
		id: 4,
		video: 'videos/AEA/OurValues/ConvertedWebm/Discipline.webm',
		name: 'Discipline',
		description: 'Precision, clarity, and high standards—always'
	},
	{
		id: 5,
		video: 'videos/AEA/OurValues/ConvertedWebm/Efficiency.webm',
		name: 'Efficiency',
		description:
			'Order, responsibility, and steady execution define our daily work'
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
		bg: 'videos/AEA/OurServices/Step-1.webm'
	},
	{
		id: '2',
		title: 'Earthworks Execution',
		description:
			'Excavation, backfilling, and grading progress with precision and safety',
		bg: 'videos/AEA/OurServices/Step-2.webm'
	},
	{
		id: '3',
		title: 'Final Site Shaping',
		description:
			'Final grading and drainage control prepare the site for follow-up work',
		bg: 'videos/AEA/OurServices/Step-3.webm'
	}
]

export const digDipper = [
	{
		id: 1,
		name: 'Site Analysis',
		description:
			'We specializes in excavation, site grading, and environmental remediation. Also, we serve both residential high-rise and industrial commercial sectors across the Greater Toronto Area.'
	},
	{
		id: 2,
		name: 'Project Planning',
		description:
			'We coordinate with clients, consultants, and trades, apply value engineering where possible, and establish a clear roadmap to align expectations and prevent delays.'
	},
	{
		id: 3,
		name: 'Site Clearing',
		description:
			'Our team mobilizes to the site, sets up access points and safety zones, removes vegetation and topsoil, and prepares the ground for excavation under controlled conditions.'
	},
	{
		id: 4,
		name: 'Excavation Prep',
		description:
			'We execute precise foundation and footing excavation, prepare slab subgrades, and backfill with engineered materials compacted to spec — ensuring structural readiness.'
	},
	{
		id: 5,
		name: 'Grading & Drainage',
		description:
			'Surfaces are shaped according to plan, with accurate grade control and positive drainage flow established to protect structures and meet consultant tolerances.'
	},
	{
		id: 6,
		name: 'Final Coordination',
		description:
			'We support site access for remaining trades, maintain safety and drainage, and deliver a clean, stable surface that sets the stage for successful construction continuation.'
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
				title: 'OurValues',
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

export const faqsSection = [
	{
		id: 1,
		name: 'What types of projects does North Terra specialize in?',
		description:
			'We specialize in excavation, grading, and remediation for industrial, commercial, and residential projects — including full-site earthworks and foundation preparation.'
	},
	{
		id: 2,
		name: 'How early should North Terra be involved in a project?',
		description: ''
	},
	{
		id: 3,
		name: 'Can you support projects with accelerated timelines?',
		description: ''
	},
	{
		id: 4,
		name: 'Do you offer pre-construction planning or only fieldwork?',
		description: ''
	},
	{
		id: 5,
		name: 'What regions do you serve beyond the GTA?',
		description: ''
	},
	{
		id: 6,
		name: 'How do you estimate project timelines?',
		description: ''
	}
]

export const vacancies: IVacancy[] = [
	{
		id: '1',
		title: 'Construction Site Coordinator',
		smallDescription: 'DescDescDescDescDescDescDescDescDescDesc.',
		extortion: ['Bachelor Degree', '2-3 Years Experience', 'On Site'],
		benefits: [
			'Company events',
			'Dental care',
			'On-site parking',
			'Paid time off'
		],
		fullDescription:
			'We are looking for a Construction Project Manager to oversee excavation projects from start to finish. This role involves planning, coordination, safety control, and budget supervision. Strong leadership and organizational skills required.'
	},
	{
		id: '2',
		title: 'Junior Civil Engineer',
		smallDescription:
			'Entry-level role with learning opportunities in construction projects.',
		extortion: ['Bachelor Degree', '0-1 Year Experience', 'On Site'],
		benefits: ['Mentorship program', 'Company events', 'Travel allowance'],
		fullDescription:
			'Join our engineering team to assist in on-site project management and planning. This position is ideal for recent graduates with technical knowledge and a desire to grow in a fast-paced construction environment.'
	},
	{
		id: '3',
		title: 'Excavation Project Supervisor',
		smallDescription:
			'Coordinate excavation crews and ensure safety and quality standards.',
		extortion: [
			'High School Diploma',
			'3-5 Years Experience',
			'Field Work'
		],
		benefits: [
			'Health insurance',
			'Performance bonuses',
			'Work gear provided'
		],
		fullDescription:
			'We need a supervisor with field experience to lead excavation teams. You will be responsible for daily task management, team oversight, and ensuring compliance with safety regulations and project timelines.'
	}
]
