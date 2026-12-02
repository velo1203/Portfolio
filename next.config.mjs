/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 정적 사이트로 내보낸다. 결과는 예전 Vite 빌드처럼 dist/에 나온다.
  output: "export",
  distDir: "dist",
  images: { unoptimized: true },
};

export default nextConfig;
