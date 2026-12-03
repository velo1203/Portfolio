/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 정적 사이트로 내보낸다. 빌드 결과는 예전 Vite처럼 dist/에 나온다.
  // 개발 서버는 .next/를 따로 써서 빌드와 겹치지 않게 한다.
  output: "export",
  distDir: process.env.NODE_ENV === "production" ? "dist" : ".next",
  images: { unoptimized: true },
};

export default nextConfig;
