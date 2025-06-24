import { ILocation } from '@/shared/interfaces/recommendations.interface'

export interface IProjectHighlight {
	id: number
	title: string
	description: string[]
	area: ILocation
}
