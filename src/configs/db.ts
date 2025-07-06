import Location from '@/assets/images/project1.png'

import { IProject } from '@/shared/interfaces/project.interface'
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
		video: 'videos/OurEquipment/Caterpillar.webm'
	},
	{
		id: 2,
		name: 'komatsu',
		video: 'videos/OurEquipment/Kamatsu.webm'
	},
	{
		id: 3,
		name: 'volvo',
		video: 'videos/OurEquipment/Volvo.webm'
	},
	{
		id: 4,
		name: 'johndeere',
		video: 'videos/OurEquipment/JohnDeere.webm'
	},
	{
		id: 5,
		name: 'topcon',
		video: 'videos/OurEquipment/Topcon.webm'
	},
	{
		id: 6,
		name: 'agtech',
		video: 'videos/OurEquipment/Agtek.webm'
	}
]

export const ourValues = [
	{
		id: 1,
		video: 'videos/OurValues/Integrity.webm',
		name: 'Integrity',
		description: 'Honest work, clear communication, no shortcuts'
	},
	{
		id: 2,
		video: 'videos/OurValues/Precision.webm',
		name: 'Precision',
		description: 'Attention to detail at every stage'
	},
	{
		id: 3,
		video: 'videos/OurValues/Teamwork.webm',
		name: 'Teamwork',
		description: 'Collaboration drives every project’s success'
	},
	{
		id: 6,
		video: 'videos/OurValues/Excellence.webm',
		name: 'Excellence',
		description: 'Smart planning, smooth execution, zero waste'
	},
	{
		id: 4,
		video: 'videos/OurValues/Discipline.webm',
		name: 'Discipline',
		description: 'Precision, clarity, and high standards—always'
	},
	{
		id: 5,
		video: 'videos/OurValues/Efficiency.webm',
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
			'Successfully completed excavation and grading projects across the GTA',
		bg: 'videos/ShowUp/1001+Client.webm'
	},
	{
		id: '2',
		title: '1996',
		description: 'Founded — over two decades of earthworks experience',
		bg: 'videos/ShowUp/1996.webm'
	},
	{
		id: '3',
		title: '70+',
		description: 'Heavy-duty machines in our fleet for any site size',
		bg: 'videos/ShowUp/70+Machines.webm'
	},
	{
		id: '4',
		title: '2+',
		description: 'Union members: LiUNA 506 & Operating Engineers 793',
		bg: 'videos/ShowUp/2+Unions.webm'
	},
	{
		id: '5',
		title: '51+',
		description:
			'Skilled professionals committed to safe, accurate results',
		bg: 'videos/ShowUp/51+Workers.webm'
	}
]

export const ourServices = [
	{
		id: '1',
		title: 'Project Planning',
		description:
			'Site analysis, planning and coordination prepare the site in advance',
		bg: 'videos/OurServices/Step-1.webm'
	},
	{
		id: '2',
		title: 'Earthworks Execution',
		description:
			'Excavation, backfilling, and grading progress with precision and safety',
		bg: 'videos/OurServices/Step-2.webm'
	},
	{
		id: '3',
		title: 'Final Site Shaping',
		description:
			'Final grading and drainage control prepare the site for follow-up work',
		bg: 'videos/OurServices/Step-3.webm'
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

export const mockVacancyDescription = `
  <p><strong>Position Overview:</strong></p>
  <p>
    The Construction Project Manager (CPM) will oversee and coordinate all aspects of excavation projects,
    ensuring they are completed safely, efficiently, on time, and within budget. This role requires strong
    leadership, communication, and problem-solving skills to manage teams, subcontractors, schedules,
    budgets, and client relationships effectively. The ideal candidate has extensive experience in excavation
    and construction project management.
  </p>

  <p><strong>Key Responsibilities:</strong></p>
  <ul>
    <li><strong>1. Project Planning and Coordination:</strong>
      <ul>
        <li>Develop comprehensive project plans, including schedules, resources, and budgets.</li>
        <li>Coordinate with clients, engineers, and other stakeholders to define project scope and requirements.</li>
        <li>Ensure proper permits, licenses, and documentation are obtained prior to project initiation.</li>
      </ul>
    </li>
    <li><strong>2. Site Management and Supervision:</strong>
      <ul>
        <li>Oversee daily site operations, including earthmoving, grading, trenching, and other excavation tasks.</li>
        <li>Monitor progress and ensure compliance with project specifications, safety standards, and local regulations.</li>
        <li>Troubleshoot on-site challenges and implement effective solutions.</li>
      </ul>
    </li>
    <li><strong>3. Team Leadership and Collaboration:</strong>
      <ul>
        <li>Supervise construction crews, subcontractors, and vendors.</li>
        <li>Assign tasks, set performance expectations, and ensure proper training for team members.</li>
        <li>Foster a positive, collaborative work environment focused on safety and quality.</li>
      </ul>
    </li>
    <li><strong>4. Budget and Cost Management:</strong>
      <ul>
        <li>Prepare cost estimates and maintain control over project expenses.</li>
        <li>Track and report financial performance, identifying potential overruns and cost-saving opportunities.</li>
        <li>Approve invoices, change orders, and project-related expenses.</li>
      </ul>
    </li>
    <li><strong>5. Health and Safety Compliance:</strong>
      <ul>
        <li>Enforce strict adherence to OSHA regulations and company safety policies.</li>
        <li>Conduct regular safety meetings and inspections.</li>
        <li>Address and mitigate risks to ensure a safe work environment.</li>
      </ul>
    </li>
    <li><strong>6. Reporting and Communication:</strong>
      <ul>
        <li>Maintain clear and accurate records of project progress, budgets, and incidents.</li>
        <li>Provide regular updates to clients and internal stakeholders.</li>
        <li>Prepare and deliver post-project reports, including lessons learned and recommendations for improvement.</li>
      </ul>
    </li>
  </ul>

  <p><strong>Qualifications:</strong></p>
  <ul>
    <li>Bachelor’s degree in Construction Management, Civil Engineering, or a related field (preferred).</li>
    <li>5+ years of project management experience in excavation or heavy civil construction.</li>
    <li>Proficiency in construction management software (e.g., Procore, PlanGrid) and scheduling tools (e.g., Microsoft Project, Primavera).</li>
    <li>Strong understanding of excavation techniques, equipment, and safety standards.</li>
    <li>Excellent communication, organizational, and leadership skills.</li>
    <li>Ability to manage multiple projects and deadlines simultaneously.</li>
  </ul>

  <p><strong>Additional Requirements:</strong></p>
  <ul>
    <li>Valid driver’s license with a clean driving record.</li>
    <li>Willingness to travel to project sites as needed.</li>
    <li>Physical ability to inspect job sites and operate in outdoor environments.</li>
  </ul>

  <p><strong>Salary:</strong> Competitive, based on experience and qualifications.</p>
  <p><strong>Pay:</strong> $65,000.00 - $105,000.00 per year</p>

  <p><strong>Additional Pay:</strong> Bonus pay</p>
  <p><strong>Schedule:</strong> Monday to Friday</p>
  <p><strong>Work Location:</strong> Hybrid remote in Concord, ON L4K 1J5</p>
`


export const vacancies: IVacancy[] = [
	{
		id: '1',
		title: 'Construction Site Coordinator',
		smallDescription: 'DescDescDescDescDe scDescDescDescDescDesc.',
		extortion: ['Bachelor Degree', '2-3 Years Experience', 'On Site'],
		benefits: [
			'Company events',
			'Dental care',
			'On-site parking',
			'Paid time off'
		],
		fullDescription: mockVacancyDescription
	},
	{
		id: '2',
		title: 'Junior Civil Engineer',
		smallDescription:
			'Entry-level role with learning opportunities in construction projects.',
		extortion: ['Bachelor Degree', '0-1 Year Experience', 'On Site'],
		benefits: ['Mentorship program', 'Company events', 'Travel allowance'],
		fullDescription: mockVacancyDescription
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
		fullDescription: mockVacancyDescription
	}
]

export const mockProjects: IProject[] = [
	{
		id: '1',
		name: 'Maple Logistics Center',
		smallDescription:
			'Over 100 acres of bulk excavation, stormwater infrastructure, and detailed site shaping — all delivered with precision and coordination',
		area: {
			location: 'Brampton, ON',
			image: Location,
			url: 'https://maps.google.com/?q=Brampton,ON'
		},
		fullDescription: `<p><strong>Scope of Work:</strong></p>
			<ul>
			  <li>Bulk excavation &amp; cut/fill balancing</li>
			  <li>Deep footing excavation near live utilities</li>
			  <li>Stormwater pond construction</li>
			</ul>
			
			<p><strong>Key Challenge:</strong><br />
			Managing overland water-flow during storm events, while operating near existing services — with zero disruption and full safety compliance.</p>
		`
	},
	{
		id: '2',
		name: 'Northern Gateway Industrial Zone',
		smallDescription:
			'Heavy industrial development with complex utility integration and large-scale excavation requirements.',
		area: {
			location: 'Edmonton, AB',
			image: Location,
			url: 'https://maps.google.com/?q=Edmonton,AB'
		},
		fullDescription: `<p><strong>Scope of Work:</strong></p>
			<ul>
			  <li>Bulk excavation &amp; cut/fill balancing</li>
			  <li>Deep footing excavation near live utilities</li>
			  <li>Stormwater pond construction</li>
			</ul>
			
			<p><strong>Key Challenge:</strong><br />
			Managing overland water-flow during storm events, while operating near existing services — with zero disruption and full safety compliance.</p>
		`
	},
	{
		id: '3',
		name: 'Innovation Campus Phase II',
		smallDescription:
			'Phase II expansion of the tech campus, including smart infrastructure and stormwater management systems.',
		area: {
			location: 'Waterloo, ON',
			image: Location,
			url: 'https://maps.google.com/?q=Waterloo,ON'
		},
		fullDescription: `<p><strong>Scope of Work:</strong></p>
			<ul>
			  <li>Bulk excavation &amp; cut/fill balancing</li>
			  <li>Deep footing excavation near live utilities</li>
			  <li>Stormwater pond construction</li>
			</ul>
			
			<p><strong>Key Challenge:</strong><br />
			Managing overland water-flow during storm events, while operating near existing services — with zero disruption and full safety compliance.</p>
		`
	}
]
