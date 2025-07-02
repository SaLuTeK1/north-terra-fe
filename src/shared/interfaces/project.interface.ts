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
	area: ILocation
	fullDescription: string
}
