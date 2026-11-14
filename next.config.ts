import type { NextConfig } from "next";

const E21 = "https://e21studio.com";

const nextConfig: NextConfig = {
  // O e21med.com foi descontinuado em 14/11/2026: cada página vai para a
  // equivalente no e21studio.com (301), para o histórico no Google passar
  // para o domínio principal. A rota /api/capi-lead continua funcionando.
  async redirects() {
    return [
      { source: "/", destination: `${E21}/conteudo-para-medicos`, permanent: true },
      { source: "/v2", destination: `${E21}/conteudo-para-medicos`, permanent: true },
      { source: "/v3", destination: `${E21}/conteudo-para-medicos`, permanent: true },
      { source: "/politica-de-privacidade", destination: `${E21}/politica-de-privacidade`, permanent: true },
      { source: "/termos-de-uso", destination: `${E21}/termos-de-uso`, permanent: true },
      { source: "/politica-de-cookies", destination: `${E21}/politica-de-cookies`, permanent: true },
      { source: "/termos-de-contratacao", destination: `${E21}/termos-de-contratacao`, permanent: true },
      { source: "/meus-dados", destination: `${E21}/meus-dados`, permanent: true },
      { source: "/:path((?!api/|_next/).+)", destination: `${E21}/conteudo-para-medicos`, permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
