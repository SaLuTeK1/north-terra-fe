const BASE_URL = 'https://api.northterra.ca';


const urls = {
	vacancies: {
		base: '/vacancies',
	},
	projects: {
		base: '/projects',
		featured: '/projects/is-featured'
	},
	candidates:{
		base: '/candidates',
		byVacancyId: (vacancyId:string):string => `/candidates/${vacancyId}`
	}
}

export { BASE_URL , urls}