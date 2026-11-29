/** @type {import('next').NextConfig} */

// Header keamanan dasar untuk semua halaman
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  // Catatan: dulu ada experimental.serverActions.allowedOrigins ["*"] (membuka celah CSRF).
  // Proyek tidak memakai server action, jadi pengaturan itu dihapus.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Preview di Vercel: tidak ada MEDIA_DIR (folder media pipeline), jadi /media/* dilayani dari salinan
  // gambar statis public/pratinjau-media/ (tanpa video). Di PC & VPS (tanpa env VERCEL) tidak berlaku:
  // media tetap dari MEDIA_DIR lewat app/media/[...path]/route.ts.
  async rewrites() {
    if (!process.env.VERCEL) return [];
    return { beforeFiles: [{ source: "/media/:path*", destination: "/pratinjau-media/:path*" }] };
  },
  // Rute lama (desain sebelumnya) diarahkan ke halaman desain N8N yang setara
  async redirects() {
    return [
      { source: "/kabar", destination: "/berita", permanent: true },
      { source: "/capaian/cek-pip", destination: "/cek-nik", permanent: true },
      { source: "/aspirasi/cek/:id", destination: "/aspirasi", permanent: false },
      { source: "/program", destination: "/capaian", permanent: false },
      { source: "/relawan-bongsor", destination: "/capaian", permanent: false },
      { source: "/relawan-bongsor/:path*", destination: "/capaian", permanent: false },
    ];
  },
};
export default nextConfig;
