import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import {
  LANGUAGE_LIST,
  TRANSLATIONS,
  type LanguageCode,
} from '../i18n/translations';

interface LanguageSelectorProps {
  currentLang: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLang,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const active = TRANSLATIONS[currentLang];

  const filteredLanguages = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return LANGUAGE_LIST;
    return LANGUAGE_LIST.filter(
      (item) =>
        item.nativeName.toLowerCase().includes(trimmed) ||
        item.englishName.toLowerCase().includes(trimmed) ||
        item.code.toLowerCase().includes(trimmed)
    );
  }, [query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    onChange(code);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-block text-start">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={active.selectLanguageAria}
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 hover:text-[#D61F26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D61F26] whitespace-nowrap shrink-0 sm:text-sm"
      >
        <Globe className="h-4 w-4 shrink-0 text-[#D61F26]" aria-hidden="true" />
        <span>{active.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-neutral-400 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="absolute end-0 z-40 mt-2 w-64 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg"
            role="listbox"
            aria-label={active.selectLanguageAria}
          >
            {/* Quick search */}
            <div className="border-b border-neutral-100 p-2">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-neutral-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={active.searchLanguagePlaceholder}
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 pe-3 ps-8 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#D61F26] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Language options */}
            <div className="max-h-72 overflow-y-auto py-1">
              {filteredLanguages.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-neutral-500">
                  {active.noLanguageFound}
                </p>
              ) : (
                filteredLanguages.map((lang) => {
                  const isSelected = lang.code === currentLang;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(lang.code)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-start text-xs transition-colors sm:text-sm ${
                        isSelected
                          ? 'bg-red-50/70 font-semibold text-[#D61F26]'
                          : 'text-neutral-800 hover:bg-neutral-50'
                      }`}
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate">{lang.nativeName}</span>
                        <span className="truncate text-[11px] font-normal text-neutral-400">
                          {lang.englishName}
                        </span>
                      </span>
                      {isSelected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#D61F26]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
