import { AxiosResponse } from 'axios'

export type IRes<T> = Promise<AxiosResponse<T>>

export interface IPaginationMeta  {
	page: number,
	limit?: number
}

export interface IPaginatedRes<T> extends IPaginationMeta{
	data: T
	totalItems: number
	totalPages: number
}
