import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
	images: {
		remotePatterns: [
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '3001',
				pathname: '/uploads/**',
			},
			{
				protocol: 'https',
				hostname: 'northterra-bucket.s3.ca-central-1.amazonaws.com',
				pathname: '/**'
			}
		],
	},
};

export default nextConfig;
