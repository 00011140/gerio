'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { BookOpen, Landmark } from 'lucide-react'

type L = { en: string; uz: string; ru: string }

const SCHOLARS: { name: L; years: string; work: L; languages: string }[] = [
  { name: { en: 'Muhammad al-Khwarizmi', uz: 'Muhammad al-Xorazmiy', ru: 'Мухаммад аль-Хорезми' }, years: '783–850', work: { en: 'Al-Jabr wa al-Muqabala', uz: 'Al-Jabr va al-Muqobala', ru: 'Аль-Джабр ва аль-Мукабала' }, languages: 'UZ, EN, RU' },
  { name: { en: 'Abu Nasr al-Farabi', uz: 'Abu Nasr al-Forobiy', ru: 'Абу Наср аль-Фараби' }, years: '873–950', work: { en: 'The Virtuous City', uz: 'Fozil odamlar shahri', ru: 'Город добродетельных' }, languages: 'UZ, EN, RU' },
  { name: { en: 'Abu Ali Ibn Sina', uz: 'Abu Ali Ibn Sino', ru: 'Абу Али Ибн Сина' }, years: '980–1037', work: { en: 'The Canon of Medicine', uz: 'Tib qonunlari', ru: 'Канон врачебной науки' }, languages: 'UZ, EN, RU, TR' },
  { name: { en: 'Imam al-Bukhari', uz: 'Imom al-Buxoriy', ru: 'Имам аль-Бухари' }, years: '810–870', work: { en: "Al-Jami' as-Sahih", uz: "Al-Jome' as-Sahih", ru: 'Аль-Джами ас-Сахих' }, languages: 'UZ, EN, RU, TR' },
  { name: { en: 'Burhan al-Din al-Marghinani', uz: 'Burhoniddin al-Marg\'inoniy', ru: 'Бурханиддин аль-Маргинани' }, years: '1123–1197', work: { en: 'Al-Hidaya', uz: 'Al-Hidoya', ru: 'Аль-Хидая' }, languages: 'UZ, EN, RU' },
  { name: { en: 'Mirzo Ulugh Beg', uz: 'Mirzo Ulug\'bek', ru: 'Мирзо Улугбек' }, years: '1394–1449', work: { en: 'Zij-i Guragani', uz: 'Zij-i Ko\'ragoniy', ru: 'Зидж-и Гурагани' }, languages: 'UZ, EN, RU' },
  { name: { en: 'Mahmud al-Kashgari', uz: 'Mahmud Koshg\'ariy', ru: 'Махмуд Кашгари' }, years: '11th c.', work: { en: 'Diwan Lughat al-Turk', uz: 'Devonu lug\'otit turk', ru: 'Диван лугат ат-Тюрк' }, languages: 'UZ, EN, RU, TR' },
  { name: { en: 'Jalal al-Din Rumi', uz: 'Jaloliddin Rumiy', ru: 'Джалаладдин Руми' }, years: '1207–1273', work: { en: 'Masnavi', uz: 'Masnaviy', ru: 'Маснави' }, languages: 'UZ, TR, EN, RU, TJ' },
  { name: { en: 'Al-Zamakhshari', uz: 'Az-Zamaxshariy', ru: 'Аз-Замахшари' }, years: '1075–1144', work: { en: "Muqaddimat al-Adab", uz: "Muqaddimat al-Adab", ru: 'Мукаддимат аль-Адаб' }, languages: 'RU, UZ, TR' },
  { name: { en: 'Nizami Ganjavi', uz: 'Nizomiy Ganjaviy', ru: 'Низами Гянджеви' }, years: '1141–1209', work: { en: 'Khamsa (Layli and Majnun)', uz: 'Xamsa (Layli va Majnun)', ru: 'Хамса (Лейли и Меджнун)' }, languages: 'UZ, AZ, EN, RU' },
  { name: { en: 'Alisher Navoi', uz: 'Alisher Navoiy', ru: 'Алишер Навои' }, years: '1441–1501', work: { en: 'Khamsa; Muhakamat al-Lughatayn', uz: 'Xamsa; Muhokamatul lug\'atayn', ru: 'Хамса; Мухакамат аль-Лугатайн' }, languages: 'UZ, RU, EN' },
  { name: { en: 'Abdurahman Jami', uz: 'Abdurahmon Jomiy', ru: 'Абдурахман Джами' }, years: '1414–1492', work: { en: 'Baharistan; Yusuf and Zulaykha', uz: 'Bahoriston; Yusuf va Zulayxo', ru: 'Бахаристан; Юсуф и Зулейха' }, languages: 'TR, RU, UZ' },
]

const MONUMENTS: { name: L; country: L; period: string; description: L }[] = [
  { name: { en: 'Ulugbek Observatory', uz: 'Ulug\'bek rasadxonasi', ru: 'Обсерватория Улугбека' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '1420', description: { en: 'Scientific and astronomical uniqueness, sextant structure, and role in world astronomy.', uz: 'Ilmiy va astronomik noyobligi, sekstant tuzilishi va jahon astronomiyasidagi roli.', ru: 'Научная и астрономическая уникальность, устройство секстанта и роль в мировой астрономии.' } },
  { name: { en: 'Ak-Saray Palace Complex', uz: 'Oqsaroy saroy majmuasi', ru: 'Дворцовый комплекс Ак-Сарай' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '1380–1404', description: { en: 'Grand scale and refined architectural decoration expressing the power of the Timurid state.', uz: 'Temuriylar davlati qudratini ifodalovchi ulkan ko\'lam va nafis me\'moriy bezak.', ru: 'Грандиозный масштаб и утончённый архитектурный декор, выражающий мощь государства Тимуридов.' } },
  { name: { en: 'Gur-e-Amir Mausoleum', uz: 'Go\'ri Amir maqbarasi', ru: 'Мавзолей Гур-Эмир' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '1403–1404', description: { en: 'Timurid mausoleum architecture: dome, portal, interior decoration.', uz: 'Temuriylar maqbara me\'morchiligi: gumbaz, portal, ichki bezak.', ru: 'Архитектура мавзолеев Тимуридов: купол, портал, внутренний декор.' } },
  { name: { en: 'Kalon Minaret', uz: 'Kalon minorasi', ru: 'Минарет Калон' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '1127', description: { en: 'Function of the minaret, proportions, and role in shaping the city\'s architectural image.', uz: 'Minora vazifasi, nisbatlari va shahar me\'moriy qiyofasini shakllantirishdagi roli.', ru: 'Функция минарета, пропорции и роль в формировании архитектурного облика города.' } },
  { name: { en: 'Bibi-Khanym Mosque', uz: 'Bibi Xonim masjidi', ru: 'Мечеть Биби-Ханым' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '1399–1404', description: { en: 'Large domed mosque\'s scale, structural solutions, and historical sources.', uz: 'Katta gumbazli masjidning ko\'lami, konstruktiv yechimlari va tarixiy manbalari.', ru: 'Масштаб большой купольной мечети, конструктивные решения и исторические источники.' } },
  { name: { en: 'Samanid Mausoleum', uz: 'Somoniylar maqbarasi', ru: 'Мавзолей Саманидов' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '9th–10th c.', description: { en: 'Classical example of baked-brick composition and early Islamic architectural geometry.', uz: 'Pishiq g\'ishtdan yasalgan kompozitsiyaning klassik namunasi va ilk islom me\'moriy geometriyasi.', ru: 'Классический пример кирпичной композиции и ранней исламской архитектурной геометрии.' } },
  { name: { en: 'Ulugbek Madrasah', uz: 'Ulug\'bek madrasasi', ru: 'Медресе Улугбека' }, country: { en: 'Uzbekistan', uz: 'O\'zbekiston', ru: 'Узбекистан' }, period: '1417–1420', description: { en: 'Scientific center of the Timurid Renaissance, astronomical school, Registan Square.', uz: 'Temuriylar Renessansining ilmiy markazi, astronomiya maktabi, Registon maydoni.', ru: 'Научный центр Ренессанса Тимуридов, астрономическая школа, площадь Регистан.' } },
  { name: { en: 'Divriği Great Mosque and Hospital', uz: 'Divrig\'i Ulu masjidi va shifoxonasi', ru: 'Великая мечеть и больница Дивриги' }, country: { en: 'Turkey', uz: 'Turkiya', ru: 'Турция' }, period: '1228–1229', description: { en: 'Unique stone carving in Anatolian Seljuk architecture and hospital-mosque synthesis.', uz: 'Anadolu Saljuqiy me\'morchiligidagi noyob tosh o\'ymakorligi va shifoxona-masjid sintezi.', ru: 'Уникальная каменная резьба в анатолийской сельджукской архитектуре и синтез больницы и мечети.' } },
  { name: { en: "Shirvanshahs' Palace Complex", uz: 'Shirvanshohlar saroy majmuasi', ru: 'Дворцовый комплекс Ширваншахов' }, country: { en: 'Azerbaijan', uz: 'Ozarbayjon', ru: 'Азербайджан' }, period: '15th c.', description: { en: 'Palace ensemble (mosque, divankhana, mausoleum) — questions on urban palace culture.', uz: 'Saroy ansambli (masjid, devonxona, maqbara) — shahar saroy madaniyati.', ru: 'Дворцовый ансамбль (мечеть, диванхана, мавзолей) — городская дворцовая культура.' } },
  { name: { en: 'Mausoleum of Khoja Ahmed Yasawi', uz: 'Xo\'ja Ahmad Yassaviy maqbarasi', ru: 'Мавзолей Ходжи Ахмеда Яссави' }, country: { en: 'Kazakhstan', uz: 'Qozog\'iston', ru: 'Казахстан' }, period: '1389–1405', description: { en: 'Dome typology, khanqah, and religious space as a sacred pilgrimage center.', uz: 'Gumbaz tipologiyasi, xonaqoh va muqaddas ziyoratgoh markazi.', ru: 'Типология куполов, ханака и священное пространство паломничества.' } },
  { name: { en: 'Uzgen Minaret and Mausoleums', uz: 'O\'zgan minorasi va maqbaralari', ru: 'Узгенский минарет и мавзолеи' }, country: { en: 'Kyrgyzstan', uz: 'Qirg\'iziston', ru: 'Кыргызстан' }, period: '10th–13th c.', description: { en: 'Karakhanid epigraphy and evolution of architectural forms.', uz: 'Qoraxoniylar davri epigrafiyasi va me\'moriy shakllar evolyutsiyasi.', ru: 'Эпиграфика Караханидского периода и эволюция архитектурных форм.' } },
  { name: { en: 'Hulbuk Palace Complex', uz: 'Hulbuk saroy majmuasi', ru: 'Дворцовый комплекс Хулбук' }, country: { en: 'Tajikistan', uz: 'Tojikiston', ru: 'Таджикистан' }, period: '9th–11th c.', description: { en: 'Palace architecture and archaeological findings for period identification.', uz: 'Saroy me\'morchiligi va davr aniqlash uchun arxeologik topilmalar.', ru: 'Дворцовая архитектура и археологические находки для определения периода.' } },
  { name: { en: 'Sultan Sanjar Mausoleum', uz: 'Sulton Sanjar maqbarasi', ru: 'Мавзолей Султана Санджара' }, country: { en: 'Turkmenistan', uz: 'Turkmaniston', ru: 'Туркменистан' }, period: '1157', description: { en: 'Key monument of Seljuk monumental architecture, particularly dome construction.', uz: 'Saljuqiy monumental me\'morchilikning asosiy yodgorligi, ayniqsa gumbaz qurilishi.', ru: 'Ключевой памятник сельджукской монументальной архитектуры, особенно купольного строительства.' } },
]

export default function AboutPage() {
  const { t, language } = useTranslation()
  const l = (obj: L) => obj[language as keyof L] || obj.en

  return (
    <PageLayout title={t.about.title} subtitle={t.about.subtitle}>
      <SectionContainer>
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-playfair font-bold text-primary">{t.about.overviewTitle}</h2>
            <p className="text-muted-foreground leading-relaxed">{t.about.description}</p>
          </div>

          <div className="bg-secondary/5 rounded-lg p-6 border border-border">
            <h3 className="text-xl font-playfair font-bold text-primary mb-3">{t.about.missionTitle}</h3>
            <p className="text-muted-foreground leading-relaxed">{t.about.goals}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-playfair font-bold text-primary">{t.about.valuesTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: t.about.values.heritage, description: t.about.values.heritageDesc },
                { title: t.about.values.excellence, description: t.about.values.excellenceDesc },
                { title: t.about.values.community, description: t.about.values.communityDesc },
                { title: t.about.values.growth, description: t.about.values.growthDesc },
              ].map((value) => (
                <div key={value.title} className="bg-card border border-border rounded-lg p-5 hover:shadow-lg transition-shadow">
                  <h4 className="font-playfair font-bold text-primary mb-1.5">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scholars Table */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-7 h-7 text-accent" />
              <h2 className="text-2xl font-playfair font-bold text-primary">{t.about.scholarsTitle}</h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="px-4 py-3 text-left font-semibold">#</th>
                    <th className="px-4 py-3 text-left font-semibold">{t.about.scholar}</th>
                    <th className="px-4 py-3 text-left font-semibold">{t.about.majorWork}</th>
                    <th className="px-4 py-3 text-left font-semibold">{t.about.availableIn}</th>
                  </tr>
                </thead>
                <tbody>
                  {SCHOLARS.map((s, i) => (
                    <tr key={i} className={`border-t border-border ${i % 2 === 0 ? 'bg-white' : 'bg-muted/30'}`}>
                      <td className="px-4 py-2.5 text-muted-foreground font-mono">{i + 1}</td>
                      <td className="px-4 py-2.5">
                        <span className="font-semibold text-primary">{l(s.name)}</span>
                        <span className="text-xs text-muted-foreground ml-2">({s.years})</span>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground italic">{l(s.work)}</td>
                      <td className="px-4 py-2.5 text-xs text-muted-foreground">{s.languages}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Monuments Table */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Landmark className="w-7 h-7 text-accent" />
              <h2 className="text-2xl font-playfair font-bold text-primary">{t.about.monumentsTitle}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {MONUMENTS.map((m, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-4 hover:shadow-lg transition-shadow space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-playfair font-bold text-primary text-sm">{l(m.name)}</h4>
                    <span className="text-[11px] font-mono bg-primary/10 text-primary px-2 py-0.5 rounded shrink-0">{m.period}</span>
                  </div>
                  <p className="text-xs font-semibold text-accent">{l(m.country)}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{l(m.description)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Event Details */}
          <div className="bg-accent/10 border border-accent/30 rounded-lg p-6 space-y-4">
            <h3 className="text-xl font-playfair font-bold text-primary">{t.about.eventDetailsTitle}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="font-semibold text-primary mb-1 text-sm">{t.about.when}</p>
                <p className="text-sm text-muted-foreground">{t.home.statDates}</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1 text-sm">{t.about.where}</p>
                <p className="text-sm text-muted-foreground">Tashkent, Uzbekistan</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1 text-sm">{t.about.participants}</p>
                <p className="text-sm text-muted-foreground">{t.home.statAges} — {t.home.statCountries}</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1 text-sm">{t.about.categories}</p>
                <p className="text-sm text-muted-foreground">{t.home.subjects.history}, {t.home.subjects.geography}, {t.home.subjects.literature}, {t.home.subjects.art}, {t.home.subjects.civilization}</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1 text-sm">{t.about.languages}</p>
                <p className="text-sm text-muted-foreground">{t.about.officialLanguagesValue}</p>
              </div>
              <div>
                <p className="font-semibold text-primary mb-1 text-sm">{t.about.teamFormat}</p>
                <p className="text-sm text-muted-foreground">{t.about.teamFormatValue}</p>
              </div>
            </div>
          </div>

          <div className="text-center space-y-3">
            <p className="text-muted-foreground">{t.about.regulationsPrompt}</p>
            <a href="/regulations" className="inline-block bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm">
              {t.common.readMore}
            </a>
          </div>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
