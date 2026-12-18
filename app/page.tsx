'use client';

import PhotoCarousel from '@/components/PhotoCarousel';
import { assetPath } from '@/lib/assetPath';
import { photoWorks } from '@/lib/data';
import { useT } from '@/lib/useT';
import Link from 'next/link';

export default function Home() {
  const t = useT();

  return (
    <div className="bg-warm-white">
      {/* Hero Section - Editorial */}
      <section className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32">
        <div className="max-w-3xl xl:max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold text-charcoal mb-8 leading-tight">
            {t('home.title')}
          </h1>
          <p className="text-lg text-charcoal/75 leading-relaxed max-w-2xl xl:max-w-3xl">
            {t('home.description')}
          </p>
        </div>
      </section>

      {/* Featured Photo Carousel */}
      <section className="max-w-4xl xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <PhotoCarousel works={photoWorks} />
      </section>

      {/* Two Main Projects */}
      <section className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          {/* Live Images */}
          <div>
            <h2 className="text-3xl font-bold text-charcoal mb-6">{t('home.liveVideos')}</h2>
            <p className="text-charcoal/70 mb-8 leading-relaxed">
              {t('home.liveVideosDesc')}
            </p>
            <Link
              href="/live-images"
              className="inline-block px-6 py-3 bg-charcoal text-warm-white hover:bg-charcoal/90 transition-colors font-medium"
            >
              {t('home.viewGallery')}
            </Link>
          </div>

          {/* Cyanotypes */}
          <div>
            <h2 className="text-3xl font-bold text-charcoal mb-6">{t('home.cyanotypes')}</h2>
            <p className="text-charcoal/70 mb-8 leading-relaxed">
              {t('home.cyanotypesDesc')}
            </p>
            <Link
              href="/cyanotypes"
              className="inline-block px-6 py-3 bg-charcoal text-warm-white hover:bg-charcoal/90 transition-colors font-medium"
            >
              {t('home.viewPrints')}
            </Link>
          </div>
        </div>

        {/* Android App */}
        <div className="border-t border-charcoal/10 pt-16 md:pt-24 mt-24">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-charcoal mb-6">{t('home.appTitle')}</h2>
              <p className="text-charcoal/70 mb-8 leading-relaxed">
                {t('home.appDesc')}
              </p>
              <Link
                href="/app"
                className="inline-block px-6 py-3 bg-charcoal text-warm-white hover:bg-charcoal/90 transition-colors font-medium"
              >
                {t('home.appCta')}
              </Link>
            </div>
            <div className="max-w-xs w-full mx-auto">
              <video
                src={assetPath('/images/app/demo.mp4')}
                autoPlay
                muted
                loop
                playsInline
                className="w-full rounded border border-charcoal/10"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-12">
            {['live-camera', 'gallery', 'photo-viewer'].map((name) => (
              <img
                key={name}
                src={assetPath(`/images/app/${name}.webp`)}
                alt={t('home.appAlt')}
                loading="lazy"
                className="w-full rounded border border-charcoal/10"
              />
            ))}
          </div>
        </div>

        {/* Brief About Section */}
        <div className="border-t border-charcoal/10 pt-16 md:pt-24">
          <div className="max-w-3xl xl:max-w-4xl">
            <h2 className="text-2xl font-bold text-charcoal mb-6">{t('home.aboutBrief')}</h2>
            <p className="text-charcoal/70 mb-8 leading-relaxed">
              {t('home.aboutBriefText')}
            </p>
            <Link href="/about" className="text-charcoal hover:text-charcoal/60 transition-colors font-medium">
              {t('home.learnMore')}
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-charcoal text-warm-white py-16 md:py-24 mt-24">
        <div className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">{t('home.contactCTA')}</h2>
          <p className="text-warm-white/80 mb-8">
            {t('home.contactCTADesc')}
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 bg-warm-white text-charcoal hover:bg-warm-white/90 transition-colors font-medium"
          >
            {t('home.contactLink')}
          </Link>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-charcoal/70 mb-4">{t('home.followUpdates')}</p>
        <a
          href="https://instagram.com/pierre_banwarth"
          target="_blank"
          rel="noopener noreferrer"
          className="text-charcoal hover:text-charcoal/60 transition-colors font-medium"
        >
          @pierre_banwarth
        </a>
      </section>
    </div>
  );
}
