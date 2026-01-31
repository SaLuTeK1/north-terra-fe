import { ILocation } from '@/shared/interfaces/recommendations.interface'

export interface IProjectHighlight {
	id: number
	title: string
	description: string[]
	area: ILocation
}

export interface IProject {
	id: string
	name: string
	smallDescription: string
	showOfDescription: string
	area: ILocation
	fullDescription: string
	type?: string
}
