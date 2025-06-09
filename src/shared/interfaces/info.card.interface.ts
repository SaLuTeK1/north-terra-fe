import { StaticImport } from 'next/dist/shared/lib/get-img-props'

export interface ICard {
	id: string
	title: string
	description: string
	bg?: StaticImport
}

export interface IAccordion {
	id: number
	name: string
	description: string
}
