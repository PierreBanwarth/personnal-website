'use client';

import { useLanguage } from '@/app/LanguageContext';
import { useT } from '@/lib/useT';

const REPO_URL = 'https://github.com/PierreBanwarth/GBCamera-Android-Manager';
const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`;

type Bi = { fr: string; en: string };

const evolution: { feature: Bi; before: Bi; after: Bi }[] = [
    {
        feature: { fr: 'Caméra en direct', en: 'Live camera' },
        before: {
            fr: "Pas de vue en direct : l'application gère des photos déjà prises, stockées sur la cartouche.",
            en: 'No live view: the app manages photos already taken, stored on the cartridge.',
        },
        after: {
            fr: 'Prévisualisation du capteur en direct via le lecteur USB, avec exposition, palettes, tramage, grille de cadrage et torche.',
            en: 'Live preview of the sensor through the USB reader, with exposure, palettes, dithering, framing grid and torch.',
        },
    },
    {
        feature: { fr: 'Vidéo', en: 'Video' },
        before: { fr: 'Pas disponible.', en: 'Not available.' },
        after: {
            fr: "Enregistrement MP4 avec horodatage de chaque image, micro en option, réencodage par palette et extraction de frames en PNG.",
            en: 'MP4 recording with a timestamp on every frame, optional microphone, palette re-encoding and PNG frame extraction.',
        },
    },
    {
        feature: { fr: 'Simulation de capteur', en: 'Sensor simulation' },
        before: { fr: 'Pas disponible.', en: 'Not available.' },
        after: {
            fr: "La caméra du téléphone simule le capteur Game Boy (mappage du registre d'exposition), pour cadrer sans cartouche.",
            en: 'The phone camera simulates the Game Boy sensor (exposure register mapping), to frame without a cartridge.',
        },
    },
    {
        feature: { fr: 'Lecteurs compatibles', en: 'Supported readers' },
        before: {
            fr: "GBxCart et émulateur d'imprimante Arduino.",
            en: 'GBxCart and the Arduino printer emulator.',
        },
        after: {
            fr: "GBxCart RW, GBFlash, Game Bub, Joey Jr, Epilogue GB Operator, lecteurs LK génériques, et mise à jour firmware intégrée.",
            en: 'GBxCart RW, GBFlash, Game Bub, Joey Jr, Epilogue GB Operator, generic LK readers, and in-app firmware updates.',
        },
    },
    {
        feature: { fr: 'Galerie et impression', en: 'Gallery and printing' },
        before: {
            fr: 'Import, palettes et cadres, HDR, animations, impression Game Boy Printer, sauvegardes.',
            en: 'Import, palettes and frames, HDR, animations, Game Boy Printer, backups.',
        },
        after: {
            fr: 'Tout cela reste, avec une galerie unifiée qui regroupe photos et vidéos.',
            en: 'All of that remains, in a unified gallery gathering photos and videos.',
        },
    },
];

export default function AppPage() {
    const t = useT();
    const { language } = useLanguage();
    return (
        <div className="bg-warm-white min-h-screen">
            {/* Header */}
            <section className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">{t('app.title')}</h1>
                <p className="text-lg text-cyanotype font-semibold mb-8">{t('app.subtitle')}</p>
                <p className="max-w-3xl text-charcoal/80 text-lg leading-relaxed">
                    {t('app.description')}
                </p>
            </section>

            {/* Download */}
            <section className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="bg-charcoal text-warm-white p-8 rounded border border-charcoal/10">
                    <h2 className="text-2xl font-bold mb-4">{t('app.downloadTitle')}</h2>
                    <p className="text-warm-white/80 mb-8 leading-relaxed">
                        {t('app.downloadDesc')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href={LATEST_RELEASE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-3 bg-warm-white text-charcoal hover:bg-warm-white/90 transition-colors font-medium text-center"
                        >
                            {t('app.downloadCta')}
                        </a>
                        <a
                            href={REPO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-6 py-3 border border-warm-white/40 text-warm-white hover:bg-warm-white/10 transition-colors font-medium text-center"
                        >
                            {t('app.sourceCta')}
                        </a>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-4">
                <h2 className="text-2xl font-bold text-charcoal mb-10">{t('app.featuresTitle')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    <div>
                        <h3 className="text-lg font-semibold text-charcoal mb-3">{t('app.featureLiveTitle')}</h3>
                        <p className="text-charcoal/80 leading-relaxed">{t('app.featureLiveDesc')}</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-charcoal mb-3">{t('app.featureVideoTitle')}</h3>
                        <p className="text-charcoal/80 leading-relaxed">{t('app.featureVideoDesc')}</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-charcoal mb-3">{t('app.featureGalleryTitle')}</h3>
                        <p className="text-charcoal/80 leading-relaxed">{t('app.featureGalleryDesc')}</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-charcoal mb-3">{t('app.featureHardwareTitle')}</h3>
                        <p className="text-charcoal/80 leading-relaxed">{t('app.featureHardwareDesc')}</p>
                    </div>
                </div>
            </section>

            {/* Getting started */}
            <section className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="border-t border-charcoal/10 pt-16">
                    <h2 className="text-2xl font-bold text-charcoal mb-8">{t('app.howTitle')}</h2>
                    <ol className="space-y-6">
                        {[1, 2, 3, 4].map((step) => (
                            <li key={step} className="flex gap-4">
                                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-charcoal/30 text-charcoal text-sm font-semibold">
                                    {step}
                                </span>
                                <p className="text-charcoal/80 leading-relaxed">{t(`app.how${step}`)}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Hardware requirements */}
            <section className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="bg-charcoal/5 p-8 rounded border border-charcoal/10">
                    <h2 className="text-xl font-bold text-charcoal mb-4">{t('app.hardwareTitle')}</h2>
                    <p className="text-charcoal/80 leading-relaxed">{t('app.hardwareDesc')}</p>
                </div>
            </section>

            {/* Approach */}
            <section className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <h2 className="text-2xl font-bold text-charcoal mb-6">{t('app.approachTitle')}</h2>
                <p className="text-charcoal/80 leading-relaxed">{t('app.approachText')}</p>
            </section>

            {/* Before / after */}
            <section className="max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <h2 className="text-2xl font-bold text-charcoal mb-8">{t('app.evolutionTitle')}</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-charcoal/20">
                                <th className="py-3 pr-4 font-semibold text-charcoal"></th>
                                <th className="py-3 pr-4 font-semibold text-charcoal">{t('app.beforeTitle')}</th>
                                <th className="py-3 font-semibold text-charcoal">{t('app.afterTitle')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {evolution.map((row) => (
                                <tr key={row.feature.en} className="border-b border-charcoal/10 align-top">
                                    <th scope="row" className="py-4 pr-4 font-semibold text-charcoal whitespace-nowrap">
                                        {row.feature[language]}
                                    </th>
                                    <td className="py-4 pr-4 text-charcoal/70">{row.before[language]}</td>
                                    <td className="py-4 text-charcoal/80">{row.after[language]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
