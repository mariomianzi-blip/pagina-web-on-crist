/**
 * ============================================================================
 * ONCRIST OFFICIAL APK CONFIGURATION
 * ============================================================================
 * Set `ONCRIST_APK_DOWNLOAD_URL` to the public HTTPS URL of the signed
 * official ONCRIST Android APK before publishing.
 *
 * Example:
 *   export const ONCRIST_APK_DOWNLOAD_URL =
 *     "https://cdn.example.com/releases/oncrist-1.0.0.apk";
 *
 * You may also set `VITE_ONCRIST_APK_URL` in Cloudflare Pages Environment
 * Variables instead of editing this file directly.
 *
 * Leave empty ("") while the official release is not yet published.
 * No fake file or simulated download will be generated.
 */
export const ONCRIST_APK_DOWNLOAD_URL: string =
  (import.meta.env.VITE_ONCRIST_APK_URL ?? '').trim();

/**
 * Optional secondary/official app link variable (e.g. web app, store page, or mirror).
 * Configure here or via `VITE_ONCRIST_APP_LINK` in Cloudflare Pages Environment Variables.
 */
export const ONCRIST_APP_LINK: string =
  (import.meta.env.VITE_ONCRIST_APP_LINK ?? '').trim();

/**
 * Release metadata displayed on the download page when available.
 * Leave empty ("") until a real build is published.
 */
export const ONCRIST_APK_VERSION: string =
  (import.meta.env.VITE_ONCRIST_APK_VERSION ?? '').trim();

export const ONCRIST_APK_FILE_SIZE: string =
  (import.meta.env.VITE_ONCRIST_APK_FILE_SIZE ?? '').trim();

export const ONCRIST_ANDROID_COMPATIBILITY: string =
  (import.meta.env.VITE_ONCRIST_ANDROID_COMPATIBILITY ?? '').trim() ||
  'Android 8.0+ (API 26)';

export const ONCRIST_CONTACT_EMAIL: string =
  (import.meta.env.VITE_ONCRIST_CONTACT_EMAIL ?? '').trim() ||
  'contact@oncrist.app';

export function isValidHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function hasConfiguredApkUrl(url: string = ONCRIST_APK_DOWNLOAD_URL): boolean {
  return isValidHttpUrl(url);
}
