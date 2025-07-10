const BASE_URL = 'http://127.0.0.1:3001';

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