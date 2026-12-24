// Empty for localhost; GitHub Actions supplies /Portfolio for project-site hosting.
const basePath = process.env.PAGES_BASE_PATH || '';
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default nextConfig;
