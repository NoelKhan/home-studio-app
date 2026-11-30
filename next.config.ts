import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Pin the workspace root to this folder, so Next doesn't pick up a lockfile in a
  // parent directory when the project is checked out inside a larger repository.
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
