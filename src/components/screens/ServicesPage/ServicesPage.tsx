'use client'

import ProjectHighlight from '@/components/screens/MainPage/ProjectHighlight/ProjectHighlight'
import { FaQs } from '@/components/shared/FAQs/FAQs'
import { HeaderImage } from '@/components/shared/HeaderImage/HeaderImage'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import { useFeaturedProjectsQuery } from '@/hooks/api/useProjectsQueries'

import videoImage from '@/assets/images/Video.png'
import OurServices from '@/components/screens/MainPage/OurServices/OurServices'
import { DigDipper } from '@/components/screens/ServicesPage/DigDipper'
import { BlurCircle } from '@/components/shared/BlurCircle'

const ServicesPage = () => {
        const { data: featuredProjects, isPending, isError } = useFeaturedProjectsQuery()

        return (
                <>
                        <HeaderImage
                                text={'What We Do?'}
                                url={'/images/HeaderImages/HeaderPicture2.jpg'}
                                objectPosition={'center'}
                        />

                        <OurServices noTitle />
                        <BlurCircle isRight />
                        <DigDipper />
                        <MoreAboutUs background={videoImage} />
                        {!isError && featuredProjects && featuredProjects.length > 0 && (
                                <ProjectHighlight projects={featuredProjects} />
                        )}
                        {isPending && (!featuredProjects || featuredProjects.length === 0) && (
                                <div className='mx-4 mt-12 md:mx-auto md:max-w-max-wrap'>
                                        <div className='h-[400px] animate-pulse rounded-lg bg-gray-100' />
                                </div>
                        )}
                        <BlurCircle />
                        <FaQs />
                </>
        )
}

export default ServicesPage
