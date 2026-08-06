/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export: outputs plain HTML/CSS/JS to /out with no Node server
  // required, which is what makes this deployable directly to Netlify
  // (or any static host) with zero platform-specific setup.
  output: "export",
};

module.exports = nextConfig;
