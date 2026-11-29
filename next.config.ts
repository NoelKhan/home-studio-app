import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // This project lives inside the Self-made monorepo, whose root also has a
  // lockfile. Pin the root here so Next doesn't treat the whole repo as its
  // workspace.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
