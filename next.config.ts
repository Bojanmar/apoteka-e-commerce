import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    serverActions: {
      bodySizeLimit: "8mb",
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yltpwsiwalqrekupglvm.supabase.co",
        pathname: "/storage/v1/object/public/product-images/**",
      },
      {
        protocol: "https",
        hostname: "apotekar-online.rs",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/akcije", destination: "/proizvodi?filter=akcija", permanent: true },
      { source: "/akciok", destination: "/proizvodi?filter=akcija", permanent: true },
      { source: "/apoteka-kalitea", destination: "/kontakt", permanent: true },
      { source: "/mesecne-akcije", destination: "/proizvodi?filter=akcija", permanent: true },
      { source: "/betty-akcije", destination: "/proizvodi?filter=akcija", permanent: true },
      { source: "/super-petak", destination: "/proizvodi?filter=akcija", permanent: true },
      { source: "/nase-apoteke", destination: "/kontakt", permanent: true },
      { source: "/shop", destination: "/proizvodi", permanent: true },
      { source: "/uslovi-koriscenja", destination: "/uslovi-kupovine", permanent: true },
      { source: "/pravo-na-odustajanje", destination: "/reklamacije-i-povracaj", permanent: true },
      { source: "/proizvod/:slug*", destination: "/proizvodi", permanent: true },
      { source: "/product/:slug*", destination: "/proizvodi", permanent: true },
    ];
  },
  async headers() {
    const securityHeaders = [
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          "base-uri 'self'",
          "frame-ancestors 'none'",
          "form-action 'self' https://test.nsgway.rs:50009 https://www.nsgway.rs:50010",
          "object-src 'none'",
          `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob: https:",
          "font-src 'self' data:",
          "connect-src 'self' https://*.supabase.co https://proddataapi.phabis.rs",
          "frame-src 'self' https://www.google.com https://maps.google.com",
          "upgrade-insecure-requests",
        ].join("; "),
      },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    ];

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
