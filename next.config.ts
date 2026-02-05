import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: 'export',
    images: {
        unoptimized: true, // Required for static exports
        remotePatterns: [
        {
            protocol: 'http',
            hostname: 'localhost',
            port: '8000',
            pathname: '/images/**', // More general path pattern
        },
        // Add production configuration
        {
            protocol: 'https',
            hostname: 'web.faithtech.co.ug',
            pathname: '/images/**',
        },
        {
            protocol: 'https',
            hostname: 'pos.faithtech.co.ug',
            pathname: '/images/**',
        }
        ],
    },
    // Optional: Add trailingSlash for better compatibility
    trailingSlash: true,
};

export default nextConfig;

