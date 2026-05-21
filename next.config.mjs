/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    },
    {
      source: '/resume.pdf',
      headers: [
        { key: 'Content-Disposition', value: 'attachment; filename="Manish_Sahni_Resume.pdf"' },
      ],
    },
  ],
};

export default nextConfig;
