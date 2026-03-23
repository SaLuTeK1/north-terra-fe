'use client';

import Vacancies from '@/components/screens/CareersPage/Vacancies';
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage';





// const PAGE_SIZE = 5
//
// const createPaginationItems = (currentPage: number, totalPages: number) => {
// 	if (totalPages <= 5) {
// 		return Array.from({ length: totalPages }, (_, index) => index + 1)
// 	}
//
// 	if (currentPage <= 3) {
// 		return [1, 2, 3, 'ellipsis', totalPages] as const
// 	}
//
// 	if (currentPage >= totalPages - 2) {
// 		return [
// 			1,
// 			'ellipsis',
// 			totalPages - 2,
// 			totalPages - 1,
// 			totalPages
// 		] as const
// 	}
//
// 	return [
// 		1,
// 		'ellipsis',
// 		currentPage - 1,
// 		currentPage,
// 		currentPage + 1,
// 		'ellipsis',
// 		totalPages
// 	] as const
// }

const CareersPage = () => {
	// const [page, setPage] = useState(1)

	// const { data, isPending, isError, error, isFetching } = useVacanciesQuery(
	// 	page,
	// 	PAGE_SIZE
	// )
	//
	// const totalPages = data?.totalPages ?? 1
	//
	// const paginationItems = useMemo(
	// 	() => createPaginationItems(page, totalPages),
	// 	[page, totalPages]
	// )
	//
	// const isInitialLoading = isPending && !data
	//
	// const handleChangePage = (nextPage: number) => {
	// 	if (nextPage < 1 || nextPage > totalPages || nextPage === page) return
	//
	// 	setPage(nextPage)
	// }

	const vacancyMock = [
		{
			id: 'cmlk4audb0000farw6z67gd0k',
			title: 'Construction Site Coordinator',
			status: 'OPEN',
			createdAt: '2026-02-12T23:56:27.060Z',
			updatedAt: '2026-02-13T00:10:33.569Z',

			benefits:
				'<ol><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span>Dental Insurance</li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span>Dental Insurance</li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span>Dental Insurance</li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span><strong>Dental Insurance</strong></li></ol>',

			extortion: ['On-site parking', 'On-site parking'],

			fullDescription:
				'<p>Position Overview: The Construction Project Manager (CPM) will oversee and coordinate all aspects of excavation projects, ensuring they are completed safely, efficiently, on time, and within budget. This role requires strong leadership, communication, and problem-solving skills to manage teams, subcontractors, schedules, budgets, and client relationships effectively. The ideal candidate has extensive experience in excavation and construction project management. Key Responsibilities: 1. Project Planning and Coordination: Develop comprehensive project plans, including schedules, resources, and budgets. Coordinate with clients, engineers, and other stakeholders to define project scope and requirements. Ensure proper permits, licenses, and documentation are obtained prior to project initiation. 2. Site Management and Supervision: Oversee daily site operations, including earthmoving, grading, trenching, and other excavation activities. Monitor progress and ensure compliance with project specifications, safety standards, and local regulations. Troubleshoot on-site challenges and implement effective solutions. 3. Team Leadership and Collaboration: Supervise construction crews, subcontractors, and vendors. Assign tasks, set performance expectations, and ensure proper training for team members. Foster a positive, collaborative work environment focused on safety and quality. 4. Budget and Cost Management: Prepare cost estimates and maintain control over project expenses. Track and report financial performance, identifying potential overruns and cost-saving opportunities. Approve invoices, change orders, and project-related expenses. 5. Health and Safety Compliance: Enforce strict adherence to OSHA regulations and company safety policies. Conduct regular safety meetings and inspections. Address and mitigate risks to ensure a safe work environment. 6. Reporting and Communication: Maintain clear and accurate records of project progress, budgets, and incidents. Provide regular updates to clients and internal stakeholders.</p><ol><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span>sdas</li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span>hjkhj</li><li data-list="bullet"><span class="ql-ui" contenteditable="false"></span>jklj</li><li data-list="ordered"><span class="ql-ui" contenteditable="false"></span>hjkhj</li><li data-list="ordered"><span class="ql-ui" contenteditable="false"></span>jkljkl</li></ol><p><strong>Prepare and deliver post-project reports, including lessons learned and recommendations for improvement. Qualifications: Bachelor’s degree in Construction Management, Civil Engineering, or a related field (preferred). 5+ years of project management experience in excavation or heavy civil construction. Proficiency in construction management software (e.g., Procore, PlanGrid) and scheduling tools (e.g., Microsoft Project, Primavera). Strong understanding of excavation techniques, equipment, and safety standards. Excellent communication, organizational, and leadership skills. Ability to manage multiple projects and deadlines simultaneously. Additional Requirements: Valid driver’s license with a clean driving record. Willingness to travel to project sites as needed. Physical ability to inspect job sites and operate in outdoor environments. Salary: Competitive, based on experience and qualifications. Job Type: Full-time Pay: $65,000.00-$105,000.00 per year Additional pay: Bonus pay Schedule: Monday to Friday Weekends as needed Experience: Project management: 2 years (preferred) Language: English (preferred)</strong></p>'
		}
	]

	return (
		<div className={'min-h-screen'}>
			<HeaderImage
				url={'/images/intro-2.jpg'}
				objectPosition={'center 75%'}
				text={'CAREERS AT NORTH TERRA'}
			/>
			<div className='px-4 container my-[50px] md:my-[100px] flex flex-col gap-8'>
				{/*{isError && (*/}
				{/*	<div className='rounded-10 border border-red-200 bg-red-50 px-4 py-3 text-red-600'>*/}
				{/*		{error instanceof Error*/}
				{/*			? error.message*/}
				{/*			: 'Failed to load vacancies. Please try again later.'}*/}
				{/*	</div>*/}
				{/*)}*/}

				<Vacancies
					vacancies={vacancyMock ?? []}
					isLoading={false}
					isUpdating={false}
				/>

				{/*{totalPages > 1 && (*/}
				{/*	<Pagination className='justify-center'>*/}
				{/*		<PaginationContent>*/}
				{/*			<PaginationItem>*/}
				{/*				<PaginationPrevious*/}
				{/*					onClick={() => handleChangePage(page - 1)}*/}
				{/*					disabled={page === 1 || isFetching}*/}
				{/*				/>*/}
				{/*			</PaginationItem>*/}
				{/*			{paginationItems.map((item, index) => (*/}
				{/*				<PaginationItem key={`${item}-${index}`}>*/}
				{/*					{item === 'ellipsis' ? (*/}
				{/*						<PaginationEllipsis />*/}
				{/*					) : (*/}
				{/*						<PaginationLink*/}
				{/*							isActive={page === item}*/}
				{/*							onClick={() =>*/}
				{/*								handleChangePage(item)*/}
				{/*							}*/}
				{/*							disabled={*/}
				{/*								isFetching && page !== item*/}
				{/*							}*/}
				{/*						>*/}
				{/*							{item}*/}
				{/*						</PaginationLink>*/}
				{/*					)}*/}
				{/*				</PaginationItem>*/}
				{/*			))}*/}
				{/*			<PaginationItem>*/}
				{/*				<PaginationNext*/}
				{/*					onClick={() => handleChangePage(page + 1)}*/}
				{/*					disabled={page === totalPages || isFetching}*/}
				{/*				/>*/}
				{/*			</PaginationItem>*/}
				{/*		</PaginationContent>*/}
				{/*	</Pagination>*/}
				{/*)}*/}
			</div>
		</div>
	)
}

export default CareersPage
