import type { Metadata } from 'next';
import { MuseumFrame } from '@/components/museum-research';
import { museumLocale, text } from '@/lib/museum-research';
import './atlas.css';

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const locale = museumLocale((await searchParams).lang);
  return {
    title: text(
      locale,
      'Istorijski atlas tramvaja i trolejbusa Beograda | Depo Dorćol',
      'Interactive historical tram and trolleybus atlas | Depo Dorćol',
      'Исторический атлас трамваев и троллейбусов Белграда | Депо Дорчол',
    ),
    description: text(
      locale,
      'Interaktivna istorijska mapa tramvajske i trolejbuske mreže Beograda kroz vreme.',
      'An interactive history of Belgrade tram and trolleybus networks.',
      'Интерактивная историческая карта трамвайной и троллейбусной сети Белграда.',
    ),
    metadataBase: new URL('https://depodorcol.rs'),
    alternates: {
      canonical: `/atlas?lang=${locale}`,
      languages: { sr: '/atlas?lang=sr', en: '/atlas?lang=en', ru: '/atlas?lang=ru' },
    },
    robots: { index: false, follow: true }, // Research review is ongoing.
  };
}

export default async function Page({ searchParams }: Props) {
  const locale = museumLocale((await searchParams).lang);
  const mapSrc = `/atlas/timeline.html?lang=${locale}`;

  return (
    <MuseumFrame
      locale={locale}
      path="/atlas"
      title={text(locale, 'Beograd na šinama', 'Belgrade on the tracks', 'Белград на рельсах')}
    >
      <p className="research-lead atlas-lead">
        {text(
          locale,
          'Interaktivni istorijski atlas tramvajskih i trolejbuskih linija. Birajte godine, uporedite trase i istražite kako se mreža menjala sa gradom.',
          'An interactive historical atlas of tram and trolleybus routes. Select a year, compare lines and explore how the network changed as the city grew.',
          'Интерактивный исторический атлас трамвайных и троллейбусных линий. Выбирайте годы, сравнивайте маршруты и наблюдайте, как сеть менялась вместе с городом.',
        )}
      </p>
      <div className="atlas-embed">
        <iframe
          title={text(
            locale,
            'Interaktivna mapa tramvajske i trolejbuske mreže Beograda',
            'Interactive map of Belgrade tram and trolleybus networks',
            'Интерактивная карта трамвайной и троллейбусной сети Белграда',
          )}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <p className="atlas-open">
        <a href={mapSrc} target="_blank" rel="noopener noreferrer">
          {text(
            locale,
            'Otvori mapu preko celog ekrana ↗',
            'Open the full-screen map ↗',
            'Открыть карту на весь экран ↗',
          )}
        </a>
      </p>
      <section className="research-section atlas-about">
        <h2>{text(locale, 'O karti', 'About the map', 'О карте')}</h2>
        <p>
          {text(
            locale,
            'Mapa prikazuje rekonstrukcije tramvajskih mreža od 1892. godine, trolejbuskih mreža od 1947. i posebne planirane tramvajske deonice za period 2027–2030. Poslednji sloj predstavlja planove, a ne izgrađenu infrastrukturu.',
            'The map shows reconstructions of tram networks from 1892, trolleybus networks from 1947, and a separate layer of proposed tram sections for 2027–2030. The last layer represents plans, not completed infrastructure.',
            'На карте показаны реконструкции трамвайной сети с 1892 года, троллейбусной — с 1947-го, а также отдельный слой планируемых трамвайных участков на 2027–2030 годы. Последний слой показывает планы, а не построенную инфраструктуру.',
          )}
        </p>
        <p>
          {text(
            locale,
            'Trase su istraživačka geografska interpretacija istorijskih šema, a ne geodetski precizan zapis. Datumi, izmene linija i položaji pojedinih deonica zahtevaju dodatnu proveru u izvornim dokumentima.',
            'The routes are a research-based geographic interpretation of historical diagrams, not a survey-accurate record. Dates, service changes and the position of individual sections require further checks against primary sources.',
            'Маршруты — исследовательская географическая реконструкция исторических схем, а не геодезически точная запись. Даты, изменения линий и положение отдельных участков требуют дополнительной проверки по первоисточникам.',
          )}
        </p>
        <p className="atlas-credit">
          {text(
            locale,
            'Interaktivnu kartografiju pripremio je Semjon. Kartografska podloga: OpenFreeMap / OpenStreetMap (detaljne atribucije u mapi).',
            'Interactive mapping by Semyon. Base maps: OpenFreeMap / OpenStreetMap (full attribution in the map).',
            'Интерактивную карту подготовил Семён. Картографическая подложка: OpenFreeMap / OpenStreetMap (подробная атрибуция внутри карты).',
          )}
        </p>
      </section>
    </MuseumFrame>
  );
}
