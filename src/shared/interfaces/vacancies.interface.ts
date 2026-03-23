export interface IVacancy {
	id: string
	title: string
	extortion: string[]
	benefits: string
	fullDescription: string
}

export interface IVacancyForm {
	firstName: string
	secondName: string
	email: string
	phoneNumber: string
	files: File[]
}
