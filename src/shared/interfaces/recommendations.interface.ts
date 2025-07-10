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
	images: string[] | StaticImageData[]
	url: string
}
