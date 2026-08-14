const BASE_URL = 'https://api.weexcavate.com'
// const BASE_URL = 'http://localhost:3001'


const urls = {
	vacancies: {
		base: '/vacancies'
	},
	projects: {
		base: '/projects',
		byId: (id: string) => `/projects/${id}`,
		featured: '/projects/is-featured'
	},
	candidates: {
		base: '/candidates',
		byVacancyId: (vacancyId: string): string => `/candidates/${vacancyId}`
	},
	contacts: {
		base: '/contacts'
	}
}

const baseEmail = 'estimating@northterra.ca'

export { BASE_URL, urls, baseEmail }
