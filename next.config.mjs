const adminUrl = process.env.ADMIN_URL || 'http://127.0.0.1:5173';

export default {
  async redirects() {
    return [{ source: '/admin', destination: adminUrl, permanent: false }];
  },
};
