/** @type {import('next').NextConfig} */
const nextConfig = {
  // static export عشان Azure Static Web Apps
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
