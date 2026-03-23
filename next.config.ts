import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	typedRoutes: false,

	env: {
		NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:
			process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
	},

	images: {
		remotePatterns: [
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '3001',
				pathname: '/uploads/**'
			},
			{
				protocol: 'https',
				hostname: 'northterra-bucket.s3.ca-central-1.amazonaws.com',
				pathname: '/**'
			},
			{
				protocol: 'https',
				hostname:
					'northterra-bucket-prod.s3.ca-central-1.amazonaws.com',
				pathname: '/**'
			}
		]
	},

	experimental: {
		optimizePackageImports: ['gsap', 'lucide-react']
	},

	compress: true,
	turbopack: {}
}

export default nextConfig
