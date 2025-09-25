'use client'

import Link from 'next/link'
import React, { FC } from 'react'

import { HeaderItem } from '@/components/Header/shared/interfaces/header.item.interface'
import { Button } from '@/components/ui/button'

import PenIcon from '@/assets/icons/PenIcon'

interface IProps {
	item: HeaderItem
}

const LetTalkBtn: FC<IProps> = ({ item }) => {
	return (
		<Link
			href={item.link}
			className='w-[155px] h-[44px] cursor-pointer relative flex items-center justify-center overflow-hidden rounded-lg'
		>
			<Button className={'w-full gap-2'}>
				Let&#39;s Talk
				<PenIcon size={24} color={'#ffffff'} />
			</Button>
		</Link>
	)
}

export { LetTalkBtn }
