/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { OncristLogo } from './components/OncristLogo';
import { InfoModal, type ModalKind } from './components/InfoModal';
import { LanguageSelector } from './components/LanguageSelector';
import {
  ONCRIST_APK_DOWNLOAD_URL,
  ONCRIST_APK_FILENAME,
  ONCRIST_APK_VERSION,
  ONCRIST_ANDROID_COMPATIBILITY,
  ONCRIST_CONTACT_EMAIL,
} from './config/apkConfig';
import {
  TRANSLATIONS,
  resolveInitialLanguage,
  type LanguageCode,
} from './i18n/translations';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => resolveInitialLanguage());
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const t = TRANSLATIONS[lang];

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ONCRIST_CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col bg-white text-neutral-950">
        {/* Top crimson brand hairline */}
        <div className="h-1 w-full bg-[#D61F26]" aria-hidden="true" />

        {/* Clean top bar */}
        <header className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-6 pt-5 sm:px-10 sm:pt-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0"
          >
            <OncristLogo size={30} />
            <span className="font-display text-base font-extrabold tracking-tight">
              ChristLives
            </span>
          </a>

          <LanguageSelector currentLang={lang} onChange={setLang} />
        </header>

        {/* Main single-page centered download experience */}
        <main
          id="top"
          className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-12 text-center sm:px-10 sm:py-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex w-full flex-col items-center"
          >
            {/* Official App Icon */}
            <div className="mb-7 rounded-[24px] shadow-[0_16px_36px_-12px_rgba(214,31,38,0.38)]">
              <OncristLogo size={88} />
            </div>

            {/* Application Name */}
            <h1 className="font-display text-[clamp(2.5rem,6vw,3.75rem)] font-extrabold tracking-tight text-neutral-950 leading-none">
              ChristLives
            </h1>

            {/* Official Tagline */}
            <p className="mt-3 font-display text-base font-semibold tracking-tight text-[#991B1B] sm:text-lg [text-wrap:balance]">
              {t.tagline}
            </p>

            {/* Christian Random Video Chat Description */}
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg [text-wrap:balance]">
              {t.description}
            </p>

            {/* Prominent DOWNLOAD APK Button */}
            <div className="mt-9 flex flex-col items-center">
              <motion.a
                href={ONCRIST_APK_DOWNLOAD_URL}
                download={ONCRIST_APK_FILENAME}
                rel="noopener noreferrer"
                onClick={() => setDownloadStarted(true)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#D61F26] px-10 py-3.5 font-display text-sm font-bold tracking-wide text-white shadow-[0_12px_28px_-6px_rgba(214,31,38,0.48)] transition-colors duration-150 hover:bg-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0 sm:px-11 sm:text-base"
              >
                <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.downloadApk}</span>
              </motion.a>

              {downloadStarted && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  role="status"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-neutral-600 sm:text-sm"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#D61F26]"
                    aria-hidden="true"
                  />
                  <span>{t.downloadStartedNotice}</span>
                </motion.p>
              )}
            </div>

            {/* Clean Architectural Release Specifications (Zero Pills) */}
            <section
              aria-label={t.specsLabel}
              className="mt-14 w-full max-w-xl border-y border-neutral-200 py-6"
            >
              <dl className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4 sm:divide-x sm:divide-neutral-200">
                <div className="flex flex-col items-center px-2">
                  <dt className="text-xs font-medium text-neutral-500">
                    {t.versionLabel}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-neutral-950 tabular-nums sm:text-base">
                    {ONCRIST_APK_VERSION}
                  </dd>
                </div>

                <div className="flex flex-col items-center px-2">
                  <dt className="text-xs font-medium text-neutral-500">
                    {t.compatibilityLabel}
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-neutral-950 tabular-nums sm:text-base">
                    {ONCRIST_ANDROID_COMPATIBILITY}
                  </dd>
                </div>

                <div className="flex flex-col items-center px-2">
                  <dt className="text-xs font-medium text-neutral-500">
                    Android APK
                  </dt>
                  <dd className="mt-1 font-display text-sm font-semibold text-neutral-950 tabular-nums sm:text-base">
                    {ONCRIST_APK_FILENAME}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Contact Email Section */}
            <section
              aria-labelledby="contact-section-heading"
              className="mt-10 w-full max-w-xl rounded-2xl border border-neutral-200 bg-neutral-50/70 px-6 py-6 text-start sm:px-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#D61F26]"
                      aria-hidden="true"
                    />
                    <h2
                      id="contact-section-heading"
                      className="font-display text-sm font-bold text-neutral-950 sm:text-base"
                    >
                      {t.contactTitle}
                    </h2>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {t.supportEmailLabel}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={`mailto:${ONCRIST_CONTACT_EMAIL}`}
                    className="inline-flex min-h-[40px] items-center rounded-lg border border-neutral-200 bg-white px-3.5 py-2 font-display text-xs font-semibold text-[#D61F26] transition-colors hover:border-[#D61F26] hover:text-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26] whitespace-nowrap sm:text-sm"
                  >
                    {ONCRIST_CONTACT_EMAIL}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={ONCRIST_CONTACT_EMAIL}
                    className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white px-3 py-2 text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26]"
                  >
                    {emailCopied ? (
                      <Check
                        className="h-4 w-4 text-[#D61F26]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        </main>

        {/* Quiet Minimal Footer */}
        <footer className="mx-auto w-full max-w-3xl px-6 pb-8 pt-4 text-center sm:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-500">
            <span>© {new Date().getFullYear()} ChristLives</span>
            <span aria-hidden="true" className="text-neutral-300">
              ·
            </span>
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-neutral-600 underline-offset-4 transition-colors hover:text-[#D61F26] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.privacyPolicy}</span>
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
          </div>
        </footer>

        <InfoModal
          activeModal={activeModal}
          onClose={() => setActiveModal(null)}
          t={t}
        />
      </div>
    </MotionConfig>
  );
}
