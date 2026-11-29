import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Mail, ShieldCheck } from 'lucide-react';
import { ONCRIST_CONTACT_EMAIL } from '../config/apkConfig';
import type { TranslationStrings } from '../i18n/translations';

export type ModalKind = 'privacy' | 'contact' | null;

interface InfoModalProps {
  activeModal: ModalKind;
  onClose: () => void;
  t: TranslationStrings;
}

export const InfoModal: React.FC<InfoModalProps> = ({ activeModal, onClose, t }) => {
  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  return (
    <AnimatePresence>
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/50 backdrop-blur-[2px]"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 text-start shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-2.5">
                {activeModal === 'privacy' ? (
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#D61F26]" aria-hidden="true" />
                ) : (
                  <Mail className="h-5 w-5 shrink-0 text-[#D61F26]" aria-hidden="true" />
                )}
                <h2
                  id="modal-heading"
                  className="font-display text-xl font-bold tracking-tight text-neutral-950"
                >
                  {activeModal === 'privacy' ? t.privacyTitle : t.contactTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeDialogAria}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'privacy' ? (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-700">
                <p>{t.privacyParagraph1}</p>
                <p>{t.privacyParagraph2}</p>
                <p>{t.privacyParagraph3}</p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-700">
                <p>{t.contactIntro}</p>
                <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                  <p className="text-xs font-medium text-neutral-500">{t.supportEmailLabel}</p>
                  <a
                    href={`mailto:${ONCRIST_CONTACT_EMAIL}`}
                    className="mt-1 inline-block font-display text-base font-semibold text-[#D61F26] underline-offset-4 hover:text-[#991B1B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26]"
                  >
                    {ONCRIST_CONTACT_EMAIL}
                  </a>
                </div>
                <p className="text-xs text-neutral-500">{t.contactSafetyNote}</p>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-neutral-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                {t.close}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
