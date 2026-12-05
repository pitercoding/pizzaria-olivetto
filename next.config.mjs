// Basic security headers for every route.
// There is no Content-Security-Policy on purpose: a strict one can break the
// Google Maps embed and the Formspree request, and this is a static site.
const securityHeaders = [
  // Browsers must trust the declared content type
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Send only the origin to other sites, and nothing on downgrades
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site does not need to be shown inside frames of other sites
  { key: "X-Frame-Options", value: "DENY" },
  // The site does not use these browser features
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
