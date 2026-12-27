import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Share, X } from 'lucide-react';
import type { Flavor } from '../data/flavors';
import { usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallPromptProps {
  activeFlavor: Flavor;
  hidden?: boolean;
}

export function PWAInstallPrompt({
  activeFlavor,
  hidden = false,
}: PWAInstallPromptProps) {
  const { isInstallable, isInstalled, isIOS, isDismissed, install, dismiss } =
    usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const shouldShowButton =
    !hidden && !isInstalled && !isDismissed && (isInstallable || isIOS);

  return (
    <>
      <AnimatePresence>
        {shouldShowButton && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            data-testid="pwa-install-banner"
            className="fixed top-[68px] md:top-[78px] right-4 sm:right-8 lg:right-12 z-30 inline-flex items-center gap-1 rounded-full border p-1 shadow-lg backdrop-blur-md"
            style={{
              backgroundColor: activeFlavor.modalBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
            }}
          >
            <button
              type="button"
              data-testid="pwa-install-btn"
              onClick={() => {
                if (isInstallable) {
                  void install();
                } else if (isIOS) {
                  setShowIOSGuide(true);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: activeFlavor.accent,
                color: activeFlavor.accentInk,
                outlineColor: activeFlavor.accent,
              }}
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Install Aplikasi</span>
            </button>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Sembunyikan tombol install aplikasi"
              data-testid="pwa-install-dismiss"
              className="flex h-7 w-7 items-center justify-center rounded-full cursor-pointer transition-opacity hover:opacity-75"
              style={{ color: activeFlavor.mutedInk }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
            onClick={() => setShowIOSGuide(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-install-title"
              className="w-full max-w-sm rounded-3xl border p-6 shadow-2xl"
              style={{
                backgroundColor: activeFlavor.modalBg,
                borderColor: activeFlavor.borderColor,
                color: activeFlavor.ink,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h2
                  id="ios-install-title"
                  className="font-display text-lg font-bold"
                >
                  Install Bozzz di iPhone / iPad
                </h2>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Tutup panduan"
                  className="rounded-full p-1 hover:opacity-75 cursor-pointer"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ol
                className="mt-4 space-y-2.5 text-sm leading-relaxed"
                style={{ color: activeFlavor.mutedInk }}
              >
                <li className="flex items-start gap-2">
                  <span
                    className="font-bold shrink-0"
                    style={{ color: activeFlavor.ink }}
                  >
                    1.
                  </span>
                  <span>
                    Ketuk ikon{' '}
                    <strong style={{ color: activeFlavor.ink }}>
                      Bagikan
                    </strong>{' '}
                    <Share
                      className="inline h-3.5 w-3.5 -mt-0.5"
                      aria-hidden="true"
                    />{' '}
                    di bilah Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="font-bold shrink-0"
                    style={{ color: activeFlavor.ink }}
                  >
                    2.
                  </span>
                  <span>
                    Gulir lalu pilih{' '}
                    <strong style={{ color: activeFlavor.ink }}>
                      Tambahkan ke Layar Utama
                    </strong>
                    .
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full rounded-full py-2.5 text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: activeFlavor.accent,
                  color: activeFlavor.accentInk,
                }}
              >
                Mengerti
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
