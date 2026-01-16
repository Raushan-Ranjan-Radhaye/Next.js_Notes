/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  redirects: async () => {
    return [
      {
        source: "/user",
        destination: "/",
        permanent: false,
      },
    ];
  }// yaha par bhi page ko acces nahoi kar pansge
};

export default nextConfig;
