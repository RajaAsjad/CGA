import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about-us/", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/#contact", permanent: true },
      { source: "/contact-us/", destination: "/#contact", permanent: true },
      { source: "/events-workshops", destination: "/training", permanent: true },
      { source: "/events-workshops/", destination: "/training", permanent: true },
      { source: "/investment-crowdfunding", destination: "/", permanent: true },
      { source: "/investment-crowdfunding/", destination: "/", permanent: true },
      { source: "/blogs", destination: "/about", permanent: true },
      { source: "/blogs/", destination: "/about", permanent: true },
      { source: "/blog/:path*", destination: "/about", permanent: true },
      { source: "/strategic-pillars", destination: "/", permanent: true },
      { source: "/strategic-pillars/", destination: "/", permanent: true },
      { source: "/work/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
