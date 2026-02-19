import ProjectInfoPage from '@/components/screens/ProjectInfoPage/ProjectInfoPage';



import { projectsService } from '@/services/projects.service';





export default async function page({
	params
}: {
	params: Promise<{ id: string }>
}) {
	const { id } = await params

	const { data } = await projectsService.getById(id)
	return <ProjectInfoPage project={data}/>
}
