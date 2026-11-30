/**
 * ============================================================================
 * ONCRIST OFFICIAL APK CONFIGURATION
 * ============================================================================
 * Official signed ONCRIST Android APK release URL.
 * Override with `VITE_ONCRIST_APK_URL` in Cloudflare Pages if needed.
 */
export const ONCRIST_APK_DOWNLOAD_URL: string =
  (import.meta.env.VITE_ONCRIST_APK_URL ?? '').trim() ||
  'https://github.com/mariomianzi-blip/oncrist/releases/download/v1.0.0/ONCRIST.apk';

export const ONCRIST_APK_VERSION: string =
  (import.meta.env.VITE_ONCRIST_APK_VERSION ?? '').trim() || '1.0.0';

export const ONCRIST_ANDROID_COMPATIBILITY: string =
  (import.meta.env.VITE_ONCRIST_ANDROID_COMPATIBILITY ?? '').trim() ||
  'Android 10–16';

export const ONCRIST_APK_FILENAME = 'ONCRIST.apk';

export const ONCRIST_CONTACT_EMAIL: string =
  (import.meta.env.VITE_ONCRIST_CONTACT_EMAIL ?? '').trim() ||
  'contact@christlives.app';

export function isValidHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
