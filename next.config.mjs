const isGithubPages = process.env.GITHUB_PAGES === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: isGithubPages ? 'export' : undefined,
  basePath: isGithubPages ? '/meigen-app' : '',
  trailingSlash: isGithubPages,
  images: {
    unoptimized: isGithubPages,
  },
  // cacheComponents: true,
  // partialPrefetching: true,
};

export default nextConfig;
