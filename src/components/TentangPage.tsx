import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Citrus,
  Clock,
  MapPin,
  Recycle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Flavor } from '../data/flavors';
import { ScrollReveal } from './ScrollReveal';
import { TestimonialsSection } from './TestimonialsSection';

interface TentangPageProps {
  activeFlavor: Flavor;
  onGoToVarian: () => void;
}

const FEATURES = [
  {
    icon: Citrus,
    title: '100% Ekstrak Buah Asli',
    description:
      'Setiap rasa dibangun dari sari buah matang dan seduhan botanical pilihan tanpa perisa buatan yang berlebihan.',
  },
  {
    icon: ShieldCheck,
    title: 'Tanpa Pengawet Buatan',
    description:
      'Menjaga kesegaran alami lewat pengolahan dingin dan penyegelan kaleng kedap udara yang higienis.',
  },
  {
    icon: Recycle,
    title: 'Kemasan Kaleng Daur Ulang',
    description:
      'Kaleng aluminium ramping 250 ml lebih cepat dingin, ringan dibawa, dan 100% ramah daur ulang.',
  },
  {
    icon: Sparkles,
    title: 'Diracik Segar Setiap Hari',
    description:
      'Batch kecil diracik setiap pagi di bar kami agar aroma buah dan karbonasi lembutnya selalu optimal.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Seleksi Buah & Botanical',
    description:
      'Kami memilih buah tropis matang, daun teh hijau, dan kelopak bunga dengan profil aroma paling bersih.',
  },
  {
    number: '02',
    title: 'Infusi & Karbonasi Halus',
    description:
      'Sari buah dipadukan dengan air dingin berkarbonasi lembut serta pemanis tebu rendah kalori (2–5 g).',
  },
  {
    number: '03',
    title: 'Segel Dingin Siap Minum',
    description:
      'Racikan langsung dikemas pada suhu 4–6 °C agar sensasi segar langsung terasa sejak tegukan pertama.',
  },
];

export function TentangPage({ activeFlavor, onGoToVarian }: TentangPageProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <motion.div
      ref={scrollRef}
      key="page-tentang"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10"
      data-testid="tentang-page"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:gap-12 pb-10">
        {/* Brand Story Section */}
        <section
          aria-labelledby="tentang-hero-title"
          className="grid grid-cols-1 gap-8 rounded-3xl border p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center shadow-xl"
          style={{
            backgroundColor: activeFlavor.modalBg,
            borderColor: activeFlavor.borderColor,
            color: activeFlavor.ink,
          }}
        >
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: activeFlavor.mutedInk }}
            >
              Cerita Bozzz
            </p>
            <h1
              id="tentang-hero-title"
              className="font-display mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.08]"
            >
              Kesegaran modern dalam satu kaleng ramping.
            </h1>

            <div className="mt-6">
              <button
                type="button"
                onClick={onGoToVarian}
                className="inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold cursor-pointer shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: activeFlavor.accent,
                  color: activeFlavor.accentInk,
                  outlineColor: activeFlavor.accent,
                }}
              >
                Jelajahi 6 Varian
              </button>
            </div>
          </div>

          <div
            className="space-y-4 text-sm sm:text-base leading-relaxed"
            style={{ color: activeFlavor.mutedInk }}
          >
            <p>
              <strong style={{ color: activeFlavor.ink }}>Bozzz</strong> lahir
              dari keinginan sederhana untuk menghadirkan minuman soda ringan
              yang benar-benar segar, tidak terlalu manis, dan nyaman dinikmati
              setiap hari. Kami percaya minuman pendamping aktivitas seharusnya
              mengangkat mood tanpa meninggalkan rasa berat.
            </p>
            <p>
              Terinspirasi dari buah tropis matang dan seduhan botanical yang
              jernih, setiap varian Bozzz diracik dengan kadar gula rendah 2–5
              gram per kaleng. Hasilnya adalah sensasi karbonasi lembut dengan
              aroma buah yang bersih—baik dinikmati langsung dari kaleng dingin
              maupun saat berkumpul bersama teman.
            </p>
          </div>
        </section>

        {/* 4 Key Advantage Cards */}
        <ScrollReveal scrollRootRef={scrollRef}>
          <section aria-labelledby="keunggulan-title">
            <div className="mb-5">
              <p
                className="text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: activeFlavor.mutedInk }}
              >
                Standar Kualitas
              </p>
              <h2
                id="keunggulan-title"
                className="font-display mt-1 text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: activeFlavor.ink }}
              >
                Alasan memilih Bozzz
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="flex flex-col rounded-2xl border p-5 sm:p-6 shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-xl"
                    style={{
                      backgroundColor: activeFlavor.modalBg,
                      borderColor: activeFlavor.borderColor,
                      color: activeFlavor.ink,
                    }}
                  >
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: activeFlavor.accent,
                        color: activeFlavor.accentInk,
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold leading-snug">
                      {feature.title}
                    </h3>
                    <p
                      className="mt-2 text-xs sm:text-sm leading-relaxed"
                      style={{ color: activeFlavor.mutedInk }}
                    >
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* 3-Step Visual Process */}
        <ScrollReveal scrollRootRef={scrollRef}>
          <section
            aria-labelledby="proses-title"
            className="rounded-3xl border p-7 sm:p-9 shadow-lg"
            style={{
              backgroundColor: activeFlavor.modalBg,
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.ink,
            }}
          >
            <div className="mb-7">
              <p
                className="text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: activeFlavor.mutedInk }}
              >
                Dari Buah ke Kaleng
              </p>
              <h2
                id="proses-title"
                className="font-display mt-1 text-2xl sm:text-3xl font-bold tracking-tight"
              >
                Proses pembuatan dalam 3 langkah
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  className="relative flex flex-col rounded-2xl border p-5 sm:p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-lg"
                  style={{
                    backgroundColor: activeFlavor.surfaceBg,
                    borderColor: activeFlavor.borderColor,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold tabular-nums"
                      style={{
                        backgroundColor: activeFlavor.accent,
                        color: activeFlavor.accentInk,
                      }}
                    >
                      {step.number}
                    </span>
                    {idx < STEPS.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block h-px flex-1"
                        style={{ backgroundColor: activeFlavor.borderColor }}
                      />
                    )}
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold">
                    {step.title}
                  </h3>
                  <p
                    className="mt-1.5 text-xs sm:text-sm leading-relaxed"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Customer Testimonials & Reviews Section */}
        <ScrollReveal scrollRootRef={scrollRef}>
          <TestimonialsSection activeFlavor={activeFlavor} />
        </ScrollReveal>

        {/* Footer: Outlet Location, Operating Hours & Certification Logo Slots */}
        <ScrollReveal scrollRootRef={scrollRef}>
          <footer
          aria-label="Informasi outlet dan sertifikasi Bozzz"
          className="rounded-3xl border p-7 sm:p-9 shadow-lg"
          style={{
            backgroundColor: activeFlavor.modalBg,
            borderColor: activeFlavor.borderColor,
            color: activeFlavor.ink,
          }}
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Location */}
            <div className="flex items-start gap-3.5">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: activeFlavor.surfaceBg,
                  color: activeFlavor.ink,
                }}
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold">
                  Lokasi Outlet
                </h3>
                <p
                  className="mt-1 text-xs sm:text-sm leading-relaxed"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  Bozzz Flagship Bar
                  <br />
                  Jl. Senopati No. 28, Kebayoran Baru
                  <br />
                  Jakarta Selatan 12190
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3.5">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: activeFlavor.surfaceBg,
                  color: activeFlavor.ink,
                }}
              >
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold">
                  Jam Operasional
                </h3>
                <p
                  className="mt-1 text-xs sm:text-sm leading-relaxed tabular-nums"
                  style={{ color: activeFlavor.mutedInk }}
                >
                  Senin – Jumat: 10.00 – 21.00 WIB
                  <br />
                  Sabtu – Minggu: 09.00 – 22.00 WIB
                </p>
              </div>
            </div>

            {/* Certification Logo Slots */}
            <div>
              <h3 className="font-display text-base font-bold">Sertifikasi</h3>
              <p
                className="mt-1 text-xs"
                style={{ color: activeFlavor.mutedInk }}
              >
                Slot logo resmi (placeholder)
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div
                  className="flex h-14 min-w-[116px] flex-col items-center justify-center rounded-xl border border-dashed px-4 text-center"
                  style={{
                    borderColor: activeFlavor.borderColor,
                    backgroundColor: activeFlavor.surfaceBg,
                  }}
                >
                  <span className="font-display text-xs font-bold tracking-wider uppercase">
                    HALAL
                  </span>
                  <span
                    className="text-[10px]"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    Logo Placeholder
                  </span>
                </div>

                <div
                  className="flex h-14 min-w-[116px] flex-col items-center justify-center rounded-xl border border-dashed px-4 text-center"
                  style={{
                    borderColor: activeFlavor.borderColor,
                    backgroundColor: activeFlavor.surfaceBg,
                  }}
                >
                  <span className="font-display text-xs font-bold tracking-wider uppercase">
                    BPOM RI
                  </span>
                  <span
                    className="text-[10px]"
                    style={{ color: activeFlavor.mutedInk }}
                  >
                    Logo Placeholder
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t pt-5 text-xs"
            style={{
              borderColor: activeFlavor.borderColor,
              color: activeFlavor.mutedInk,
            }}
          >
            <span>© {new Date().getFullYear()} Bozzz Beverage. Seluruh hak dilindungi.</span>
            <span>Diseduh &amp; dikemas segar di Jakarta.</span>
          </div>
          </footer>
        </ScrollReveal>
      </div>
    </motion.div>
  );
}
