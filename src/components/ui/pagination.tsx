import * as React from 'react'

import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

import { cn } from '@/lib/utils'

const Pagination = React.forwardRef<
        HTMLElement,
        React.ComponentPropsWithoutRef<'nav'>
>(({ className, ...props }, ref) => (
        <nav
                ref={ref}
                role='navigation'
                aria-label='pagination'
                className={cn('mx-auto flex w-full items-center justify-between md:justify-center', className)}
                {...props}
        />
))
Pagination.displayName = 'Pagination'

const PaginationContent = React.forwardRef<
        HTMLUListElement,
        React.ComponentPropsWithoutRef<'ul'>
>(({ className, ...props }, ref) => (
        <ul ref={ref} className={cn('flex flex-row items-center gap-2', className)} {...props} />
))
PaginationContent.displayName = 'PaginationContent'

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
        ({ className, ...props }, ref) => (
                <li ref={ref} className={cn('list-none', className)} {...props} />
        )
)
PaginationItem.displayName = 'PaginationItem'

const PaginationLink = React.forwardRef<
        HTMLButtonElement,
        React.ComponentPropsWithoutRef<'button'> & { isActive?: boolean }
>(({ className, isActive, disabled, ...props }, ref) => (
        <button
                ref={ref}
                disabled={disabled}
                className={cn(
                        'flex h-9 min-w-[2.25rem] items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50',
                        isActive &&
                                'border-transparent bg-main-blue text-white hover:bg-main-blue hover:text-white',
                        className
                )}
                {...props}
        />
))
PaginationLink.displayName = 'PaginationLink'

const PaginationPrevious = React.forwardRef<
        HTMLButtonElement,
        React.ComponentPropsWithoutRef<'button'>
>(({ className, ...props }, ref) => (
        <PaginationLink ref={ref} aria-label='Go to previous page' className={className} {...props}>
                <ChevronLeft className='h-4 w-4' />
        </PaginationLink>
))
PaginationPrevious.displayName = 'PaginationPrevious'

const PaginationNext = React.forwardRef<
        HTMLButtonElement,
        React.ComponentPropsWithoutRef<'button'>
>(({ className, ...props }, ref) => (
        <PaginationLink ref={ref} aria-label='Go to next page' className={className} {...props}>
                <ChevronRight className='h-4 w-4' />
        </PaginationLink>
))
PaginationNext.displayName = 'PaginationNext'

const PaginationEllipsis = React.forwardRef<
        HTMLSpanElement,
        React.ComponentPropsWithoutRef<'span'>
>(({ className, ...props }, ref) => (
        <span ref={ref} className={cn('flex h-9 w-9 items-center justify-center', className)} {...props}>
                <MoreHorizontal className='h-4 w-4' />
                <span className='sr-only'>More pages</span>
        </span>
))
PaginationEllipsis.displayName = 'PaginationEllipsis'

export {
        Pagination,
        PaginationContent,
        PaginationEllipsis,
        PaginationItem,
        PaginationLink,
        PaginationNext,
        PaginationPrevious
}
