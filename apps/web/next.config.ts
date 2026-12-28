import type { NextConfig } from "next";

const config: NextConfig = {
  // These packages ship TypeScript source, so Next.js compiles them.
  transpilePackages: ["@chorka/auth", "@chorka/ui"],
  // The icon package has thousands of files. Load only the icons in use.
  experimental: { optimizePackageImports: ["@phosphor-icons/react"] },
};

export default config;
