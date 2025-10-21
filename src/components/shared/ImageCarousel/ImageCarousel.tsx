"use client"

import Image from 'next/image'
import React from 'react'

import {
        Carousel,
        CarouselContent,
        CarouselItem,
        CarouselNext,
        CarouselPrevious
} from '@/components/ui/carousel'

import { cn } from '@/lib/utils'

interface ImageCarouselProps {
        images: string[]
        alt: string
        className?: string
        imageClassName?: string
        priority?: boolean
        showControls?: boolean
        previousClassName?: string
        nextClassName?: string
        sizes?: string
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({
        images,
        alt,
        className,
        imageClassName,
        priority = false,
        showControls = true,
        previousClassName,
        nextClassName,
        sizes = '100vw'
}) => {
        if (!images?.length) {
                return null
        }

        const shouldShowControls = showControls && images.length > 1

        return (
                <Carousel className={cn('h-full w-full', className)} opts={{ loop: true }}>
                        <CarouselContent className='h-full !ml-0'>
                                {images.map((image, index) => (
                                        <CarouselItem key={`${image}-${index}`} className='relative h-full !pl-0'>
                                                <Image
                                                        src={image}
                                                        alt={`${alt} image ${index + 1}`}
                                                        fill
                                                        className={cn('object-cover', imageClassName)}
                                                        sizes={sizes}
                                                        priority={priority && index === 0}
                                                />
                                        </CarouselItem>
                                ))}
                        </CarouselContent>
                        {shouldShowControls ? (
                                <>
                                        <CarouselPrevious
                                                className={cn(
                                                        'z-20 h-10 w-10 rounded-full border-none bg-black/40 text-white hover:bg-black/60',
                                                        previousClassName
                                                )}
                                        />
                                        <CarouselNext
                                                className={cn(
                                                        'z-20 h-10 w-10 rounded-full border-none bg-black/40 text-white hover:bg-black/60',
                                                        nextClassName
                                                )}
                                        />
                                </>
                        ) : null}
                </Carousel>
        )
}

export { ImageCarousel }
