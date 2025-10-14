// const BASE_URL = 'https://api.northterra.ca'
const BASE_URL = 'http://localhost:3001'

const urls = {
        vacancies: {
                base: '/vacancies'
        },
        projects: {
                base: '/projects',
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

export { BASE_URL, urls }
