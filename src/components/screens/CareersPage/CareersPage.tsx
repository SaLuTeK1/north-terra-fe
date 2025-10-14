'use client'

import { useMemo, useState } from 'react'

import Vacancies from '@/components/screens/CareersPage/Vacancies'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'
import {
        Pagination,
        PaginationContent,
        PaginationEllipsis,
        PaginationItem,
        PaginationLink,
        PaginationNext,
        PaginationPrevious
} from '@/components/ui/pagination'

import { useVacanciesQuery } from '@/hooks/api/useVacanciesQuery'

const PAGE_SIZE = 5

const createPaginationItems = (currentPage: number, totalPages: number) => {
        if (totalPages <= 5) {
                return Array.from({ length: totalPages }, (_, index) => index + 1)
        }

        if (currentPage <= 3) {
                return [1, 2, 3, 'ellipsis', totalPages] as const
        }

        if (currentPage >= totalPages - 2) {
                return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages] as const
        }

        return [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', totalPages] as const
}

const CareersPage = () => {
        const [page, setPage] = useState(1)

        const { data, isPending, isError, error, isFetching } = useVacanciesQuery(page, PAGE_SIZE)

        const totalPages = data?.totalPages ?? 1

        const paginationItems = useMemo(
                () => createPaginationItems(page, totalPages),
                [page, totalPages]
        )

        const isInitialLoading = isPending && !data

        const handleChangePage = (nextPage: number) => {
                if (nextPage < 1 || nextPage > totalPages || nextPage === page) return

                setPage(nextPage)
        }

        return (
                <>
                        <HeaderImage
                                url={'/images/HeaderImages/HeaderPicture3.jpg'}
                                objectPosition={'center 75%'}
                                text={'Our Roles'}
                        />
                        <div className='px-4 md:w-wrap w-full md:max-w-max-wrap md:mx-auto my-[50px] md:my-[100px] flex flex-col gap-8'>
                                {isError && (
                                        <div className='rounded-10 border border-red-200 bg-red-50 px-4 py-3 text-red-600'>
                                                {error instanceof Error
                                                        ? error.message
                                                        : 'Failed to load vacancies. Please try again later.'}
                                        </div>
                                )}

                                <Vacancies
                                        vacancies={data?.data ?? []}
                                        isLoading={isInitialLoading}
                                        isUpdating={isFetching && !isInitialLoading}
                                />

                                {totalPages > 1 && (
                                        <Pagination className='justify-center'>
                                                <PaginationContent>
                                                        <PaginationItem>
                                                                <PaginationPrevious
                                                                        onClick={() => handleChangePage(page - 1)}
                                                                        disabled={page === 1 || isFetching}
                                                                />
                                                        </PaginationItem>
                                                        {paginationItems.map((item, index) => (
                                                                <PaginationItem key={`${item}-${index}`}>
                                                                        {item === 'ellipsis' ? (
                                                                                <PaginationEllipsis />
                                                                        ) : (
                                                                                <PaginationLink
                                                                                        isActive={page === item}
                                                                                        onClick={() => handleChangePage(item)}
                                                                                        disabled={isFetching && page !== item}
                                                                                >
                                                                                        {item}
                                                                                </PaginationLink>
                                                                        )}
                                                                </PaginationItem>
                                                        ))}
                                                        <PaginationItem>
                                                                <PaginationNext
                                                                        onClick={() => handleChangePage(page + 1)}
                                                                        disabled={page === totalPages || isFetching}
                                                                />
                                                        </PaginationItem>
                                                </PaginationContent>
                                        </Pagination>
                                )}
                        </div>
                </>
        )
}

export default CareersPage
