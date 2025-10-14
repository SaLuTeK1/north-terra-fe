'use client'

import dynamic from 'next/dynamic'
import React from 'react'

import Introduction from '@/components/screens/MainPage/Introduction/Introduction'
import OurCalculation from '@/components/screens/MainPage/OurCalculation/OurCalculation'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { BlurCircle } from '@/components/shared/BlurCircle'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import { useFeaturedProjectsQuery } from '@/hooks/api/useProjectsQueries'

import videoImage from '@/assets/images/Hook.png'

const LazyOurEquip = dynamic(
        () =>
                import('@/components/screens/AboutUs/OurEquip/OurEquip').then(mod => ({
                        default: mod.OurEquip
                })),
        {
                loading: () => <div className='h-[400px] animate-pulse rounded-lg bg-gray-100' />
        }
)

const LazyOurValues = dynamic(
        () =>
                import('@/components/screens/MainPage/OurValues/OurValues').then(mod => ({ default: mod.OurValues })),
        {
                loading: () => <div className='h-[600px] animate-pulse rounded-lg bg-gray-100' />
        }
)

const LazyProjectHighlight = dynamic(
        () => import('@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'),
        {
                loading: () => <div className='h-[500px] animate-pulse rounded-lg bg-gray-100' />
        }
)

const MainPage = () => {
        const { data: featuredProjects, isPending, isError } = useFeaturedProjectsQuery()

        return (
                <main className={'h-full'}>
                        <Introduction />
                        <OurCalculation />
                        <BlurCircle isRight />
                        {!isError && featuredProjects && featuredProjects.length > 0 && (
                                <LazyProjectHighlight projects={featuredProjects} />
                        )}
                        {isPending && (!featuredProjects || featuredProjects.length === 0) && (
                                <div className='mx-4 mt-12 md:mx-auto md:max-w-max-wrap'>
                                        <div className='h-[500px] animate-pulse rounded-lg bg-gray-100' />
                                </div>
                        )}
                        <BlurCircle />
                        <OurServices />
                        <LazyOurEquip />
                        <MoreAboutUs background={videoImage} />
                        <BlurCircle isRight />
                        <LazyOurValues />
                        <FaQs />
                        <BlurCircle />
                </main>
        )
}

export default MainPage
