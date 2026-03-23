import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

type Options = {
	start?: string
	sectionX?: number
	formX?: number
	sectionDuration?: number
	formDuration?: number
	fieldsStagger?: number
}

export const useGsapLetsTalkBuild = (
	rootRef: React.RefObject<HTMLDivElement | null>,
	sectionRef: React.RefObject<HTMLElement | null>,
	formRef: React.RefObject<HTMLElement | null>,
	options: Options = {}
) => {
	useLayoutEffect(() => {
		const root = rootRef.current
		const section = sectionRef.current
		const form = formRef.current
		if (!root || !section || !form) return

		// reduced motion
		if (typeof window !== 'undefined') {
			const reduce = window.matchMedia(
				'(prefers-reduced-motion: reduce)'
			).matches
			if (reduce) return
		}

		const ctx = gsap.context(() => {
			// Початкові стани
			gsap.set([section, form], { autoAlpha: 0 })

			// “Будування” через reveal (clipPath) + невеликий зсув
			gsap.set(section, {
				x: -(options.sectionX ?? 80),
				clipPath: 'inset(0 100% 0 0 round 6px)' // закрито справа-наліво
			})

			gsap.set(form, {
				x: options.formX ?? 80,
				clipPath: 'inset(0 0 0 100% round 6px)' // закрито зліва-направо
			})

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: root,
					start: options.start ?? 'top 78%',
					toggleActions: 'play none none none'
				},
				defaults: { ease: 'power3.out' }
			})

			// 1) Ліва секція
			tl.to(section, {
				autoAlpha: 1,
				x: 0,
				clipPath: 'inset(0 0% 0 0 round 6px)',
				duration: options.sectionDuration ?? 0.9
			})

			// 2) Права форма
			tl.to(
				form,
				{
					autoAlpha: 1,
					x: 0,
					clipPath: 'inset(0 0 0 0 round 6px)',
					duration: options.formDuration ?? 0.9
				},
				'-=0.25'
			)

			// 3) (Опційно) “поля як деталі конструктора”
			const fields = form.querySelectorAll(
				'input, textarea, [data-animate="field"]'
			)
			if (fields.length) {
				tl.fromTo(
					fields,
					{ autoAlpha: 0, y: 14 },
					{
						autoAlpha: 1,
						y: 0,
						duration: 0.5,
						stagger: options.fieldsStagger ?? 0.06
					},
					'-=0.35'
				)
			}

			// cleanup styles щоб не заважало responsive/layout
			tl.add(() => {
				gsap.set([section, form], { clearProps: 'clipPath' })
			})
		}, root)

		return () => ctx.revert()
	}, [
		rootRef,
		sectionRef,
		formRef,
		options.start,
		options.sectionX,
		options.formX,
		options.sectionDuration,
		options.formDuration,
		options.fieldsStagger
	])
}
