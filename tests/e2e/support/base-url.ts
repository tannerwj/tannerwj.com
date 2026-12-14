export const BASE_URL = process.env.E2E_BASE_URL ?? 'https://tannerwj.com';
export const SHARE_ORIGIN = new URL(BASE_URL).origin === 'https://beta.tannerwj.com'
  ? 'https://beta.tannerwj.com'
  : 'https://tannerwj.com';
