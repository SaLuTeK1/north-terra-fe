import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	env: {
		NEXT_PUBLIC_GOOGLE_MAPS_API_KEY:
			process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
	},
	/* config options here */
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
				hostname: 'northterra-bucket-prod.s3.ca-central-1.amazonaws.com',
				pathname: '/**'
			}
		]
	},
	// Performance optimizations
	experimental: {
		optimizePackageImports: ['gsap', 'lucide-react']
	},
	// Enable compression
	compress: true,
	// Optimize bundle size (enabled by default in Next.js 13+)
	// Enable webpack optimizations
	webpack: (config, { dev, isServer }) => {
		// Optimize video loading
		config.module.rules.push({
			test: /\.(webm|mp4|ogg)$/,
			use: {
				loader: 'file-loader',
				options: {
					publicPath: '/_next/static/videos/',
					outputPath: 'static/videos/'
				}
			}
		})

		return config
	}
}

export default nextConfig
