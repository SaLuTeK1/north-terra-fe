import Image from 'next/image'
import React, { FC } from 'react'

import videoImage from '@/assets/images/AboutUs/image.png'

interface IProps {}

const Introduction: FC<IProps> = () => {
	return (
		<div className={'w-full h-[53vh] overflow-hidden'}>
			<div className={'relative h-full w-full'}>
				<Image
					src={videoImage}
					alt='Introduction'
					fill
					style={{ objectFit: 'contain' }}
					priority
				/>
			</div>
		</div>
	)
}

export { Introduction }
