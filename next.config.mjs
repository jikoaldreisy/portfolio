/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the whole site is HTML/CSS/JS on disk, deployable to
  // Render, Pages, or any static host with no Node runtime.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // The dev-only Next.js badge. It never ships in `next build` output; this
  // just removes it from the local dev server too.
  devIndicators: false,
};

export default nextConfig;
