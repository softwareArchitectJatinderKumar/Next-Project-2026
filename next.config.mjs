const nextConfig = {
async headers() {
  return [
    {
      source: "/_next/:path*",
      headers: [
        { key: "Cache-Control", value: "no-store" }
      ]
    },
     {
        source: "/_next/data/(.*)",
        headers: [
          { key: "Cache-Control", value: "no-store" }
        ]
      },
  ];
},

    async redirects(){
        return [
            {
                source:"/",
                destination:"/login",
                permanent: true,
            }
        ];
    },


   reactStrictMode: false,
   images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.lpu.in' },
      { protocol: 'https', hostname: 'files.lpu.in' }
    ]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  
};

export default nextConfig;
