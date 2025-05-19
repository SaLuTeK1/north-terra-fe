import Image from 'next/image'
import { FC } from 'react'

import { HaasGroteskText } from '@/components/ui/haas-grotesk-text'

import Artem from '@/assets/images/Peoples/ArtemOnline.png'

interface IProps {
	background?: string
}

const MoreAboutUs: FC<IProps> = () => {
	return (
		<section className={'w-full bg-blue-500'}>
			<div
				className={
					'wrap mx-auto py-[4.875rem] flex flex-row justify-between items-end'
				}
			>
				<div className={'flex flex-col'}>
					<HaasGroteskText
						style={{
							lineHeight: '55px'
						}}
						className={
							'flex text-[55px] gap-5 items-center font-medium text-white'
						}
					>
						<span
							className={
								'relative flex aspect-square h-[55px] w-[55px]'
							}
						>
							<Image
								objectFit={'cover'}
								src={Artem}
								fill
								alt={'Artem-image'}
							/>
						</span>
						Do you want
					</HaasGroteskText>
					<HaasGroteskText
						className={'flex text-[55px] font-medium text-white'}
					>
						to know more about us?
					</HaasGroteskText>
				</div>

				<span
					className={
						'font-inter underline underline-thick underline-offset-4 text-[20px] font-normal text-white'
					}
				>
					P.S <span className={'font-medium '}>Just Ask!</span>
				</span>
			</div>
		</section>
	)
}

export { MoreAboutUs }
