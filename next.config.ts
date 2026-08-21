import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites() {
    return [
      {
        source: '/(dp|pfp|avatar|headshot)',
        destination: "/s2sharpit.png",
      },
    ]
  },
  redirects() {
    return [
      {
        source: '/(png)',
        destination: "/s2sharpit.png",
        permanent: false,
      },
      {
        source: '/(cv|resume)',
        destination: "https://docs.google.com/document/d/1eG32Z_PVWRdhVLKTkvZNBSxhu6dn8tGyURIhKk14OUY/preview",
        permanent: false,
      },
      {
        source: '/(cv|resume)/pdf',
        destination: "https://drive.google.com/file/d/16Bn8xX8vIYZ4tNV3Axu7T6dLeI4-dXQG/preview",
        permanent: false,
      },
      {
        source: '/cv/AppDev',
        destination: "https://drive.google.com/file/d/1TFXWtpU2L6M873p5R2UmxGNgcu7WJ6XO/preview",
        permanent: false,
      },
    ]
  },
}

export default nextConfig;
