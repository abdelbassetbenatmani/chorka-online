import type { NextConfig } from "next";

const config: NextConfig = {
  // @chorka/ui ships TypeScript source, so Next.js compiles it.
  transpilePackages: ["@chorka/ui"],
};

export default config;
