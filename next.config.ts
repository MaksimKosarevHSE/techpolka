import type { NextConfig } from 'next';

const adminUrl = process.env.ADMIN_URL || 'http://127.0.0.1:5173';

const config: NextConfig = {
  async redirects() {
    return [{ source: '/admin', destination: adminUrl, permanent: false }];
  },
};

export default config;
