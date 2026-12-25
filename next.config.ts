import type { NextConfig } from "next";
//NEw updated
const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "52mb",
    },
  },
  async redirects() {
    return [
      // The former pre-build-1 name was shared by two rigs. The comparison
      // section links directly to their current, distinct canonical URLs.
      {
        source: "/build/pre-build-1",
        destination: "https://gamex.pk/build-your-rig#ready-builds",
        permanent: true,
      },
      {
        source: "/delivery-and-returns.html",
        destination: "https://gamex.pk/delivery-and-returns",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www\\.gamex\\.pk",
          },
        ],
        destination: "https://gamex.pk/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;