import { StaticImageData } from 'next/image'

export interface IRecommendation {
	id: number
	name: string
	position: string
	text: string
	image: ILocation
}

export interface ILocation {
	location: string
	image: string | StaticImageData
	url: string
}
