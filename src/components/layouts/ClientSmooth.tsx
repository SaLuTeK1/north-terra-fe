'use client'

import dynamic from 'next/dynamic'
import React from 'react'

const SmoothScrollLayout = dynamic(
	() => import('@/components/layouts/ScrollSmootherLayout'),
	{ ssr: false }
)

export default function ClientSmooth({
	children
}: {
	children: React.ReactNode
}) {
	return <SmoothScrollLayout>{children}</SmoothScrollLayout>
}
