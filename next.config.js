/** @type {import('next').NextConfig} */
module.exports = {
  async rewrites() {
    return [{ source: "/best-eye-surgeons-in-pakistan", destination: "/" }];
  },
};
