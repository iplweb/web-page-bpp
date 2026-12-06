/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      { source: "/migracja", destination: "/harmonogram#migracja", permanent: true },
      {
        source: "/pierwszy-miesiac",
        destination: "https://iplweb.github.io/bpp/redaktor/pierwszy-miesiac/",
        permanent: true,
      },
    ]
  },
  // Next.js Image Optimization działa na Vercel / serwerze Node.
  // W razie przejścia na statyczny eksport (`output: 'export'`) trzeba
  // przywrócić `images: { unoptimized: true }`.
}

export default nextConfig
