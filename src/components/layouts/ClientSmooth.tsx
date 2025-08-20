'use client'
import React from 'react'
import dynamic from 'next/dynamic'

const SmoothScrollLayout = dynamic(
	() => import('@/components/layouts/ScrollSmootherLayout'),
	{ ssr: false }
)

export default function ClientSmooth({ children }: { children: React.ReactNode }) {
	return <SmoothScrollLayout>{children}</SmoothScrollLayout>
}
