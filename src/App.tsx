/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Download, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { OncristLogo } from './components/OncristLogo';
import { InfoModal, type ModalKind } from './components/InfoModal';
import { LanguageSelector } from './components/LanguageSelector';
import {
  ONCRIST_APK_DOWNLOAD_URL,
  ONCRIST_APP_LINK,
  ONCRIST_APK_VERSION,
  ONCRIST_APK_FILE_SIZE,
  ONCRIST_ANDROID_COMPATIBILITY,
  hasConfiguredApkUrl,
  isValidHttpUrl,
} from './config/apkConfig';
import {
  TRANSLATIONS,
  resolveInitialLanguage,
  type LanguageCode,
} from './i18n/translations';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => resolveInitialLanguage());
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [downloadNotice, setDownloadNotice] = useState<'idle' | 'unconfigured' | 'started'>('idle');

  const t = TRANSLATIONS[lang];
  const isApkAvailable = hasConfiguredApkUrl(ONCRIST_APK_DOWNLOAD_URL);
  const hasAppLink = isValidHttpUrl(ONCRIST_APP_LINK);
  const displayVersion = ONCRIST_APK_VERSION || t.pendingReleaseValue;
  const displaySize = ONCRIST_APK_FILE_SIZE || t.pendingReleaseValue;
  const displayCompatibility = ONCRIST_ANDROID_COMPATIBILITY || t.androidCompatibilityDefault;

  useEffect(() => {
    document.documentElement.lang = t.code;
    document.documentElement.dir = t.dir;
    document.title = t.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.metaDescription);
    }

    try {
      window.localStorage.setItem('oncrist_lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang, t]);

  const handleLanguageChange = (newLang: LanguageCode) => {
    setLang(newLang);
  };

  const handleDownloadClick = () => {
    if (!isApkAvailable) {
      setDownloadNotice('unconfigured');
      return;
    }
    setDownloadNotice('started');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col bg-white text-neutral-950">
        {/* Top crimson brand hairline */}
        <div className="h-1 w-full bg-[#D61F26]" aria-hidden="true" />

        {/* Minimal top bar utility for language selection */}
        <div className="mx-auto flex w-full max-w-3xl items-center justify-end px-6 pt-5 sm:px-10 sm:pt-6">
          <LanguageSelector currentLang={lang} onChange={handleLanguageChange} />
        </div>

        {/* Main single-page centered download showcase */}
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-10 text-center sm:px-10 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full flex-col items-center"
          >
            {/* Official Logo */}
            <div className="mb-7 rounded-[24px] shadow-[0_14px_34px_-12px_rgba(214,31,38,0.35)]">
              <OncristLogo size={84} />
            </div>

            {/* Application Name */}
            <h1 className="font-display text-[clamp(2.5rem,6vw,3.75rem)] font-extrabold tracking-tight text-neutral-950 leading-none">
              ONCRIST
            </h1>

            {/* Official Tagline */}
            <p className="mt-3 font-display text-base font-semibold tracking-tight text-[#991B1B] sm:text-lg [text-wrap:balance]">
              {t.tagline}
            </p>

            {/* Short Description */}
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg [text-wrap:balance]">
              {t.description}
            </p>

            {/* Primary Action: Prominent Rounded Red DOWNLOAD APK Button */}
            <div className="mt-9 flex flex-col items-center">
              {isApkAvailable ? (
                <motion.a
                  href={ONCRIST_APK_DOWNLOAD_URL}
                  download
                  rel="noopener noreferrer"
                  onClick={handleDownloadClick}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#D61F26] px-9 py-3.5 font-display text-sm font-bold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(214,31,38,0.45)] transition-colors duration-150 hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0 sm:px-10 sm:text-base"
                >
                  <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.downloadApk}</span>
                </motion.a>
              ) : (
                <motion.button
                  type="button"
                  onClick={handleDownloadClick}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full bg-[#D61F26] px-9 py-3.5 font-display text-sm font-bold tracking-wide text-white shadow-[0_10px_24px_-6px_rgba(214,31,38,0.45)] transition-colors duration-150 hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0 sm:px-10 sm:text-base"
                >
                  <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.downloadApk}</span>
                </motion.button>
              )}

              {/* Honest feedback state (never simulates or serves a fake APK) */}
              {downloadNotice === 'unconfigured' && !isApkAvailable && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  className="mt-4 flex max-w-md items-start gap-2.5 rounded-xl border border-[#D61F26]/20 bg-red-50/60 px-4 py-3 text-start text-xs leading-relaxed text-[#7F1D1D] sm:text-sm"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D61F26]" aria-hidden="true" />
                  <span>{t.pendingReleaseNotice}</span>
                </motion.div>
              )}

              {downloadNotice === 'started' && isApkAvailable && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  className="mt-4 flex max-w-md items-center gap-2 text-xs text-neutral-600 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D61F26]" aria-hidden="true" />
                  <span>{t.downloadStartedNotice}</span>
                </motion.div>
              )}
            </div>

            {/* Clean Architectural Package Specification Grid (Zero Pills) */}
            <section
              aria-label={t.specsLabel}
              className="mt-14 w-full max-w-xl border-y border-neutral-200 py-6"
            >
              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4 sm:divide-x sm:divide-neutral-200">
                <div className="flex flex-col items-center px-2">
                  <dt className="text-xs font-medium text-neutral-500">{t.versionLabel}</dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-neutral-950 tabular-nums sm:text-base">
                    {displayVersion}
                  </dd>
                </div>

                <div className="flex flex-col items-center px-2">
                  <dt className="text-xs font-medium text-neutral-500">{t.sizeLabel}</dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-neutral-950 tabular-nums sm:text-base">
                    {displaySize}
                  </dd>
                </div>

                <div className="flex flex-col items-center px-2">
                  <dt className="text-xs font-medium text-neutral-500">
                    {t.compatibilityLabel}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-neutral-950 tabular-nums sm:text-base">
                    {displayCompatibility}
                  </dd>
                </div>
              </dl>
            </section>
          </motion.div>
        </main>

        {/* Quiet Minimal Footer */}
        <footer className="mx-auto w-full max-w-3xl px-6 pb-8 pt-4 text-center sm:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-500">
            <span>© {new Date().getFullYear()} ONCRIST</span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="cursor-pointer py-1 text-neutral-600 underline-offset-4 transition-colors hover:text-[#D61F26] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0"
            >
              {t.privacyPolicy}
            </button>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => setActiveModal('contact')}
              className="cursor-pointer py-1 text-neutral-600 underline-offset-4 transition-colors hover:text-[#D61F26] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0"
            >
              {t.contact}
            </button>
            {hasAppLink && (
              <>
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
                <a
                  href={ONCRIST_APP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 text-neutral-600 underline-offset-4 transition-colors hover:text-[#D61F26] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0"
                >
                  <span>ONCRIST App</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </>
            )}
          </div>
        </footer>

        <InfoModal activeModal={activeModal} onClose={() => setActiveModal(null)} t={t} />
      </div>
    </MotionConfig>
  );
}
