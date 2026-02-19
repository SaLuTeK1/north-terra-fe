import Image from 'next/image'

type Props = {
	images: string[]
}

export function MosaicGallery({ images }: Props) {
	if (!images?.length) return null

	// 1-2 фото: просто великі
	if (images.length <= 2) {
		return (
			<div className='grid gap-4'>
				{images.map((img, idx) => (
					<figure
						key={img + idx}
						className='relative w-full aspect-[16/9] overflow-hidden rounded-xl'
					>
						<Image
							src={img}
							alt={img ?? ''}
							fill
							className='object-cover'
						/>
					</figure>
				))}
			</div>
		)
	}

	// Ріжемо на повні "трійки"
	const triples: string[][] = []
	let i = 0
	for (; i + 2 < images.length; i += 3) {
		triples.push(images.slice(i, i + 3))
	}
	const rest = images.slice(i) // 0..2

	return (
		<div className='grid gap-4'>
			{triples.map((group, gi) => {
				const bigOnLeft = gi % 2 === 0 // чергуємо сторону
				const big = group[0]
				const s1 = group[1]
				const s2 = group[2]

				return (
					<div
						key={`triple-${gi}`}
						className={[
							'grid gap-4',
							'grid-rows-2',
							bigOnLeft
								? 'grid-cols-[2fr_1fr]'
								: 'grid-cols-[1fr_2fr]'
						].join(' ')}
					>
						{/* BIG */}
						<figure
							className={[
								'relative overflow-hidden rounded-xl',
								'row-span-2',
								bigOnLeft ? 'col-start-1' : 'col-start-2',
								'h-full' // великий квадрат як на скріні
							].join(' ')}
						>
							<Image
								src={big}
								alt={big ?? ''}
								fill
								className='object-cover'
							/>
						</figure>

						{/* Small #1 */}
						<figure
							className={[
								'relative overflow-hidden rounded-xl',
								bigOnLeft
									? 'col-start-2 row-start-1'
									: 'col-start-1 row-start-1',
								'aspect-square'
							].join(' ')}
						>
							<Image
								src={s1}
								alt={s1 ?? ''}
								fill
								className='object-cover'
							/>
						</figure>

						{/* Small #2 */}
						<figure
							className={[
								'relative overflow-hidden rounded-xl',
								bigOnLeft
									? 'col-start-2 row-start-2'
									: 'col-start-1 row-start-2',
								'aspect-square'
							].join(' ')}
						>
							<Image
								src={s2}
								alt={s2 ?? ''}
								fill
								className='object-cover'
							/>
						</figure>
					</div>
				)
			})}

			{/* Залишок 1-2 фото в кінці -> великі один за одним */}
			{rest.length > 0 && (
				<div className='grid gap-4'>
					{rest.map((img, idx) => (
						<figure
							key={img + idx}
							className='relative w-full aspect-[16/9] overflow-hidden rounded-xl'
						>
							<Image
								src={img}
								alt={img ?? ''}
								fill
								className='object-cover'
							/>
						</figure>
					))}
				</div>
			)}
		</div>
	)
}
