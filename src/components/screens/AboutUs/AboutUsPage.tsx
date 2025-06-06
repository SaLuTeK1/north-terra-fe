import React from 'react'

import { Introduction } from '@/components/screens/AboutUs/Introduction/Introduction'
import { OurEquip } from '@/components/screens/AboutUs/OurEquip/OurEquip'
import { MoreAboutUs } from '@/components/shared/MoreAboutUs/MoreAboutUs'

import videoImage from '@/assets/images/AboutUs/image.png'

const AboutUsPage = () => {
	return (
		<div>
			<Introduction />
			<OurEquip />
			<MoreAboutUs background={videoImage} />
		</div>
	)
}

export default AboutUsPage
