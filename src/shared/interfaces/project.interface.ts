import { ILocation } from '@/shared/interfaces/recommendations.interface'

export interface IProject {
	id: string
	name: string
	smallDescription: string
	area: ILocation
	type: string
	projectBanner: string
	projectDate: string
	title: string
	sections: ISection[]
	createdAt: string
}

export interface ISection {
	id: string
	name: string
	text: string
}
