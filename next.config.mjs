import { fileURLToPath } from 'node:url';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // This folder is the project root (a stray package-lock.json sits in the user folder above it)
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};

export default withNextIntl(nextConfig);