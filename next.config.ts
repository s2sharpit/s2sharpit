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
        destination: "https://drive.google.com/file/d/16Bn8xX8vIYZ4tNV3Axu7T6dLeI4-dXQG/view?usp=sharing",
        permanent: false,
      },
      {
        source: '/cv/AppDev',
        destination: "https://drive.google.com/file/d/1TFXWtpU2L6M873p5R2UmxGNgcu7WJ6XO/view?usp=sharing",
        permanent: false,
      },
    ]
  },
}

export default nextConfig;
