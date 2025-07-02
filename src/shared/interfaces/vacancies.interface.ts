export interface IVacancy {
	id: string
	title: string
	smallDescription: string
	extortion: string[]
	benefits: string[]
	fullDescription: string
}

export interface IVacancyForm {
	firstName: string
	lastName: string
	email: string
	phoneNumber: string
	files: File[]
}
