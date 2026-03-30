'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { Download, BookOpen, PenTool, Landmark, FileText } from 'lucide-react'
import REGULATION_EN from '@/lib/regulation-en.json'
import REGULATION_UZ_A from '@/lib/regulation-uz-a.json'
import REGULATION_UZ_B from '@/lib/regulation-uz-b.json'
import REGULATION_RU_A from '@/lib/regulation-ru-a.json'
import REGULATION_RU_B from '@/lib/regulation-ru-b.json'

/** Public file name contains spaces */
const ENGLISH_NIZOM_DOCX_HREF = encodeURI('/NIZOM english version.docx')

function regulationParagraphs(lang: string): string[] {
  if (lang === 'uz')
    return [...(REGULATION_UZ_A as string[]), ...(REGULATION_UZ_B as string[])]
  if (lang === 'ru') return [...(REGULATION_RU_A as string[]), ...(REGULATION_RU_B as string[])]
  return REGULATION_EN as string[]
}

function isRegulationMainHeading(para: string, index: number): boolean {
  if (index === 0) return true
  if (/^Chapter \d+\.\s/.test(para)) return true
  if (/^\d+-bob\./i.test(para)) return true
  if (/^Глава \d+\.\s/.test(para)) return true
  if (/^§\d+\.\s/.test(para)) return true
  if (/^Stage \d+\.\s/.test(para)) return true
  if (/^\d+-bosqich\./.test(para)) return true
  if (/^Этап \d+\.\s/.test(para)) return true
  return false
}

function isRegulationSubheading(para: string): boolean {
  if (/^Format:\s/.test(para)) return true
  if (/^Assessment criteria:\s/.test(para)) return true
  if (/^Baholash mezonlari:/.test(para)) return true
  if (/^Критерии оценивания:/.test(para)) return true
  if (/^Total:\s/.test(para)) return true
  if (/^Jami:/.test(para)) return true
  if (/^Итого:/.test(para)) return true
  if (/^Note:\s/.test(para)) return true
  if (/^Eslatma:/.test(para)) return true
  if (/^Примечание:/.test(para)) return true
  if (/^Purpose:\s/.test(para)) return true
  if (/^Maqsad:/.test(para)) return true
  if (/^Цель:/.test(para)) return true
  if (/^Objective:\s/.test(para)) return true
  if (/^Evaluation criteria:\s/.test(para)) return true
  return false
}

type L = { en: string; uz: string; ru: string }
type ScoringItem = { text: L; pts: number }
type ScoringBlock = { title: L; points: number; items: ScoringItem[] }

const TASK1: ScoringBlock[] = [
  {
    title: { en: '1. Biographical and Historical Context', uz: '1. Biografik va tarixiy kontekst', ru: '1. Биографический и исторический контекст' },
    points: 15,
    items: [
      { text: { en: 'Full name, kunya, pen name, and honorific titles', uz: 'To\'liq ismi, kunyasi, taxallusi va faxriy unvonlari', ru: 'Полное имя, кунья, псевдоним и почётные титулы' }, pts: 2 },
      { text: { en: 'Date and place of birth and death', uz: 'Tug\'ilgan va vafot etgan sanasi va joyi', ru: 'Дата и место рождения и смерти' }, pts: 2 },
      { text: { en: 'Political and socio-cultural environment (Khwarazm, Ghaznavid era, etc.)', uz: 'Siyosiy va ijtimoiy-madaniy muhit (Xorazm, G\'aznaviylar davri va h.k.)', ru: 'Политическая и социокультурная среда (Хорезм, эпоха Газневидов и т.д.)' }, pts: 5 },
      { text: { en: 'Education, teachers, and intellectual formation', uz: 'Ta\'limi, ustozlari va intellektual shakllanishi', ru: 'Образование, учителя и интеллектуальное становление' }, pts: 3 },
      { text: { en: 'Life trajectory and geographical movements (chronological life map)', uz: 'Hayot yo\'li va geografik ko\'chishlari (xronologik hayot xaritasi)', ru: 'Жизненный путь и географические перемещения (хронологическая карта жизни)' }, pts: 3 },
    ],
  },
  {
    title: { en: '2. Scientific Activity and Works', uz: '2. Ilmiy faoliyati va asarlari', ru: '2. Научная деятельность и труды' },
    points: 10,
    items: [
      { text: { en: 'Analysis of works (at least 3–4: "Chronology of Ancient Nations", "India", "Geodesy", "Mineralogy")', uz: 'Asarlarining tahlili (kamida 3–4: "Qadimgi xalqlar xronologiyasi", "Hindiston", "Geodeziya", "Mineralogiya")', ru: 'Анализ трудов (не менее 3–4: «Хронология древних народов», «Индия», «Геодезия», «Минералогия»)' }, pts: 3 },
      { text: { en: 'Scientific fields (astronomy, mathematics, geography, history, ethnography)', uz: 'Ilmiy sohalar (astronomiya, matematika, geografiya, tarix, etnografiya)', ru: 'Научные области (астрономия, математика, география, история, этнография)' }, pts: 2 },
      { text: { en: 'Scientific methodology (experiment, observation, comparative method)', uz: 'Ilmiy metodologiya (tajriba, kuzatish, qiyosiy usul)', ru: 'Научная методология (эксперимент, наблюдение, сравнительный метод)' }, pts: 2 },
      { text: { en: 'Innovations and discoveries that contributed to science', uz: 'Fanga qo\'shgan innovatsiyalar va kashfiyotlar', ru: 'Инновации и открытия, внёсшие вклад в науку' }, pts: 3 },
    ],
  },
  {
    title: { en: '3. Relationship with Political and Cultural Environment', uz: '3. Siyosiy va madaniy muhit bilan munosabatlari', ru: '3. Взаимоотношения с политической и культурной средой' },
    points: 10,
    items: [
      { text: { en: 'Relations with rulers (e.g., Mamunids, Mahmud of Ghazni)', uz: 'Hukmdorlar bilan munosabatlari (masalan, Ma\'muniylar, G\'aznaviy Mahmud)', ru: 'Отношения с правителями (напр., Мамуниды, Махмуд Газневи)' }, pts: 5 },
      { text: { en: 'Position within court and scholarly circles', uz: 'Saroy va ilmiy doiralardagi mavqeyi', ru: 'Положение при дворе и в научных кругах' }, pts: 2 },
      { text: { en: 'Scholarly relations with contemporaries (Ibn Sina, Abu Mansur ibn Iraq, etc.)', uz: 'Zamondoshlari bilan ilmiy aloqalari (Ibn Sino, Abu Mansur ibn Iroq va b.)', ru: 'Научные связи с современниками (Ибн Сина, Абу Мансур ибн Ирак и др.)' }, pts: 3 },
    ],
  },
  {
    title: { en: '4. Philosophical and Worldview Issues', uz: '4. Falsafiy va dunyoqarash masalalari', ru: '4. Философские и мировоззренческие вопросы' },
    points: 4,
    items: [
      { text: { en: 'View on the relationship between science and religion', uz: 'Fan va din munosabatlariga qarashi', ru: 'Взгляд на соотношение науки и религии' }, pts: 2 },
      { text: { en: 'Intercultural and interreligious tolerance (example: India)', uz: 'Madaniyatlararo va dinlararo bag\'rikenglik (misol: Hindiston)', ru: 'Межкультурная и межрелигиозная толерантность (пример: Индия)' }, pts: 2 },
    ],
  },
  {
    title: { en: '5. Historical Significance and Impact on World Science', uz: '5. Tarixiy ahamiyati va jahon faniga ta\'siri', ru: '5. Историческое значение и влияние на мировую науку' },
    points: 5,
    items: [
      { text: { en: 'Influence on Eastern scientific development', uz: 'Sharq fan taraqqiyotiga ta\'siri', ru: 'Влияние на развитие восточной науки' }, pts: 2 },
      { text: { en: 'Influence on European scientific thought', uz: 'Yevropa ilmiy tafakkuriga ta\'siri', ru: 'Влияние на европейскую научную мысль' }, pts: 1 },
      { text: { en: 'Relevance of al-Biruni\'s legacy in modern science', uz: 'Beruniy merosining zamonaviy fandagi dolzarbligi', ru: 'Актуальность наследия аль-Бируни в современной науке' }, pts: 2 },
    ],
  },
  {
    title: { en: '6. Analytical and Creative Approach', uz: '6. Tahliliy va ijodiy yondashuv', ru: '6. Аналитический и творческий подход' },
    points: 6,
    items: [
      { text: { en: 'Independent analysis and well-grounded conclusions', uz: 'Mustaqil tahlil va asosli xulosalar', ru: 'Самостоятельный анализ и обоснованные выводы' }, pts: 2 },
      { text: { en: 'Use of historical sources (evidence, citations, factual support)', uz: 'Tarixiy manbalardan foydalanish (dalillar, iqtiboslar)', ru: 'Использование исторических источников (доказательства, цитаты)' }, pts: 1 },
      { text: { en: 'Critical approach (engagement with controversial issues)', uz: 'Tanqidiy yondashuv (munozarali masalalarga munosabat)', ru: 'Критический подход (обсуждение спорных вопросов)' }, pts: 2 },
      { text: { en: 'Logical structure; proper academic terminology; linguistic accuracy', uz: 'Mantiqiy tuzilma; ilmiy terminologiya; til aniqligi', ru: 'Логическая структура; научная терминология; языковая точность' }, pts: 1 },
    ],
  },
]

const TASK2: ScoringBlock[] = [
  {
    title: { en: '1. Founder and Patronage', uz: '1. Asoschisi va homiylik', ru: '1. Основатель и покровительство' },
    points: 5,
    items: [
      { text: { en: 'Mirzo Ulugh Beg and the Timurid dynasty', uz: 'Mirzo Ulug\'bek va Temuriylar sulolasi', ru: 'Мирзо Улугбек и династия Тимуридов' }, pts: 2 },
      { text: { en: 'Ulugh Beg\'s political and scientific status', uz: 'Ulug\'bekning siyosiy va ilmiy maqomi', ru: 'Политический и научный статус Улугбека' }, pts: 2 },
      { text: { en: 'Construction under state patronage', uz: 'Davlat homiyligida qurilishi', ru: 'Строительство под государственным покровительством' }, pts: 1 },
    ],
  },
  {
    title: { en: '2. Date of Construction and Historical Context', uz: '2. Qurilish sanasi va tarixiy kontekst', ru: '2. Дата строительства и исторический контекст' },
    points: 5,
    items: [
      { text: { en: 'Exact chronology (1417–1420)', uz: 'Aniq xronologiya (1417–1420)', ru: 'Точная хронология (1417–1420)' }, pts: 2 },
      { text: { en: 'Connection to the Timurid Renaissance', uz: 'Temuriylar Renessansi bilan bog\'liqligi', ru: 'Связь с Ренессансом Тимуридов' }, pts: 2 },
      { text: { en: 'Samarkand\'s status as the capital', uz: 'Samarqandning poytaxt maqomi', ru: 'Статус Самарканда как столицы' }, pts: 1 },
    ],
  },
  {
    title: { en: '3. Naming and Ideological Meaning', uz: '3. Nomlash va g\'oyaviy ma\'no', ru: '3. Название и идеологический смысл' },
    points: 5,
    items: [
      { text: { en: 'Evidence related to the name "Ulugh Beg"', uz: '"Ulug\'bek" nomi bilan bog\'liq dalillar', ru: 'Свидетельства, связанные с именем «Улугбек»' }, pts: 2 },
      { text: { en: 'The madrasah as a center of learning', uz: 'Madrasa ilm markazi sifatida', ru: 'Медресе как центр образования' }, pts: 2 },
      { text: { en: 'Symbolism of science and astronomy', uz: 'Fan va astronomiya ramziyati', ru: 'Символика науки и астрономии' }, pts: 1 },
    ],
  },
  {
    title: { en: '4. Geographical Location and Urban Significance', uz: '4. Geografik joylashuvi va shaharsozlik ahamiyati', ru: '4. Географическое расположение и градостроительное значение' },
    points: 5,
    items: [
      { text: { en: 'Location in Registan Square', uz: 'Registon maydonidagi joylashuvi', ru: 'Расположение на площади Регистан' }, pts: 2 },
      { text: { en: 'Role in the Registan architectural ensemble', uz: 'Registon me\'moriy ansamblining shakllanishidagi roli', ru: 'Роль в формировании архитектурного ансамбля Регистана' }, pts: 2 },
      { text: { en: 'Position within urban composition', uz: 'Shahar me\'moriy kompozitsiyasidagi o\'rni', ru: 'Место в городской композиции' }, pts: 1 },
    ],
  },
  {
    title: { en: '5. Purpose of Construction and Historical Context', uz: '5. Qurilish maqsadi va tarixiy kontekst', ru: '5. Цель строительства и исторический контекст' },
    points: 5,
    items: [
      { text: { en: 'Built as a scientific center', uz: 'Ilmiy markaz sifatida qurilgan', ru: 'Построено как научный центр' }, pts: 2 },
      { text: { en: 'Formation of astronomy and mathematics school', uz: 'Astronomiya va matematika maktabining shakllanishi', ru: 'Формирование школы астрономии и математики' }, pts: 2 },
      { text: { en: 'Harmony of religious and secular sciences', uz: 'Diniy va dunyoviy fanlar uyg\'unligi', ru: 'Гармония религиозных и светских наук' }, pts: 1 },
    ],
  },
  {
    title: { en: '6. Exterior and Interior Architectural Design', uz: '6. Tashqi va ichki me\'moriy bezak', ru: '6. Внешний и внутренний архитектурный дизайн' },
    points: 8,
    items: [
      { text: { en: 'Portal (pishtaq) and façade composition', uz: 'Portal (peshtoq) va fasad kompozitsiyasi', ru: 'Портал (пештак) и композиция фасада' }, pts: 2 },
      { text: { en: 'Dome and minaret structure', uz: 'Gumbaz va minora tuzilishi', ru: 'Конструкция купола и минарета' }, pts: 2 },
      { text: { en: 'Student cells (hujras) and courtyard layout', uz: 'Hujralar va hovli rejasi', ru: 'Худжры и планировка двора' }, pts: 2 },
      { text: { en: 'Tilework, geometric ornamentation (girih), muqarnas, and calligraphy', uz: 'Koshinkorlik, geometrik naqsh (girih), muqarnas va xattotlik', ru: 'Изразцы, геометрический орнамент (гирих), мукарнас и каллиграфия' }, pts: 2 },
    ],
  },
  {
    title: { en: '7. Unique Features and Innovative Solutions', uz: '7. Noyob xususiyatlar va innovatsion yechimlar', ru: '7. Уникальные особенности и инновационные решения' },
    points: 5,
    items: [
      { text: { en: 'Scientific symbolic decorations', uz: 'Ilmiy ramziy bezaklar', ru: 'Научные символические украшения' }, pts: 2 },
      { text: { en: 'Two-storey madrasah system', uz: 'Ikki qavatli madrasa tizimi', ru: 'Двухэтажная система медресе' }, pts: 1 },
      { text: { en: 'Role in the astronomical school', uz: 'Astronomiya maktabidagi roli', ru: 'Роль в астрономической школе' }, pts: 2 },
    ],
  },
  {
    title: { en: '8. Historical Fate and Restoration', uz: '8. Tarixiy taqdiri va restavratsiya', ru: '8. Историческая судьба и реставрация' },
    points: 5,
    items: [
      { text: { en: 'Period after Ulugh Beg', uz: 'Ulug\'bekdan keyingi davr', ru: 'Период после Улугбека' }, pts: 1 },
      { text: { en: 'Condition during Shaybanid and later periods', uz: 'Shayboniylar va keyingi davrlar holati', ru: 'Состояние в период Шейбанидов и позже' }, pts: 1 },
      { text: { en: 'Restoration during the Soviet period', uz: 'Sovet davrida restavratsiya', ru: 'Реставрация в советский период' }, pts: 2 },
      { text: { en: 'Restoration during Independence', uz: 'Mustaqillik davrida restavratsiya', ru: 'Реставрация в период Независимости' }, pts: 1 },
    ],
  },
  {
    title: { en: '9. Functions and International Recognition', uz: '9. Vazifalari va xalqaro tan olinishi', ru: '9. Функции и международное признание' },
    points: 7,
    items: [
      { text: { en: 'As an educational institution', uz: 'Ta\'lim muassasasi sifatida', ru: 'Как образовательное учреждение' }, pts: 2 },
      { text: { en: 'As a scientific center', uz: 'Ilmiy markaz sifatida', ru: 'Как научный центр' }, pts: 1 },
      { text: { en: 'As a cultural and enlightenment center', uz: 'Madaniy va ma\'rifiy markaz sifatida', ru: 'Как культурно-просветительский центр' }, pts: 1 },
      { text: { en: 'UNESCO World Heritage status', uz: 'YUNESKO Jahon merosi maqomi', ru: 'Статус объекта Всемирного наследия ЮНЕСКО' }, pts: 1 },
      { text: { en: 'Protection by the Republic of Uzbekistan', uz: 'O\'zbekiston Respublikasi tomonidan muhofaza qilinishi', ru: 'Охрана Республикой Узбекистан' }, pts: 1 },
      { text: { en: 'Role in tourism and national heritage', uz: 'Turizm va milliy merosda tutgan o\'rni', ru: 'Роль в туризме и национальном наследии' }, pts: 1 },
    ],
  },
]

function ScoringSection({ sections, lang }: { sections: ScoringBlock[]; lang: string }) {
  const { t } = useTranslation()
  const l = (obj: L) => obj[lang as keyof L] || obj.en
  const pointLabel = (n: number) => (n === 1 ? t.regulations.pointSingular : t.regulations.pointPlural)
  return (
    <div className="space-y-4">
      {sections.map((section, si) => (
        <div key={si} className="rounded-lg border border-border overflow-hidden">
          <div className="bg-primary/5 px-4 py-3 flex items-center justify-between">
            <h4 className="font-semibold text-primary text-sm">{l(section.title)}</h4>
            <span className="text-xs font-bold bg-accent text-accent-foreground px-2.5 py-1 rounded-full">
              {section.points} {pointLabel(section.points)}
            </span>
          </div>
          <div className="divide-y divide-border">
            {section.items.map((item, ii) => (
              <div key={ii} className="flex items-start justify-between gap-4 px-4 py-2.5">
                <p className="text-sm text-muted-foreground">{l(item.text)}</p>
                <span className="text-xs font-semibold text-primary whitespace-nowrap">{item.pts} {pointLabel(item.pts)}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function RegulationsPage() {
  const { t, language } = useTranslation()
  const regulationParas = regulationParagraphs(language)

  return (
    <PageLayout title={t.regulations.title} subtitle={t.regulations.subtitle}>
      <SectionContainer className="!py-8 sm:!py-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start justify-between bg-primary/5 border border-primary/20 rounded-xl p-6">
            <div className="space-y-2">
              <h2 className="text-xl font-playfair font-bold text-primary">{t.regulations.downloadTitle}</h2>
              <p className="text-sm text-muted-foreground">{t.regulations.downloadText}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={ENGLISH_NIZOM_DOCX_HREF}
                download
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md font-semibold text-sm"
              >
                <Download className="w-4 h-4" />
                {t.regulations.downloadEn}
              </a>
              <a href="/regulations.docx" download className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md font-semibold text-sm">
                <Download className="w-4 h-4" />
                {t.regulations.downloadUz}
              </a>
            </div>
          </div>


          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white border border-border rounded-xl p-5 text-center space-y-1 shadow-sm">
              <BookOpen className="w-6 h-6 text-accent mx-auto" />
              <p className="text-2xl font-bold text-primary">100</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{t.regulations.maxScore}</p>
            </div>
            <div className="bg-white border border-border rounded-xl p-5 text-center space-y-1 shadow-sm">
              <PenTool className="w-6 h-6 text-accent mx-auto" />
              <p className="text-2xl font-bold text-primary">50</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{t.regulations.task1Score}</p>
            </div>
            <div className="bg-white border border-border rounded-xl p-5 text-center space-y-1 shadow-sm">
              <Landmark className="w-6 h-6 text-accent mx-auto" />
              <p className="text-2xl font-bold text-primary">50</p>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{t.regulations.task2Score}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shrink-0">1</div>
              <div>
                <h2 className="text-xl font-playfair font-bold text-primary">{t.regulations.task1Title}</h2>
                <p className="text-xs text-muted-foreground">{t.regulations.task1Format}</p>
              </div>
            </div>
            <div className="bg-accent/10 border border-accent/20 rounded-lg px-4 py-3">
              <p className="text-sm font-semibold text-primary">{t.regulations.task1Question}</p>
            </div>
            <ScoringSection sections={TASK1} lang={language} />
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shrink-0">2</div>
              <div>
                <h2 className="text-xl font-playfair font-bold text-primary">{t.regulations.task2Title}</h2>
                <p className="text-xs text-muted-foreground">{t.regulations.task2Format}</p>
              </div>
            </div>
            <div className="bg-accent/10 border border-accent/20 rounded-lg px-4 py-3">
              <p className="text-sm font-semibold text-primary">{t.regulations.task2Question}</p>
            </div>
            <ScoringSection sections={TASK2} lang={language} />
          </div>

          <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-border">
              <FileText className="w-6 h-6 text-accent shrink-0" />
              <div>
                <h2 className="text-xl font-playfair font-bold text-primary">{t.regulations.fullRegulationTitle}</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{t.regulations.fullRegulationIntro}</p>
              </div>
            </div>
            <div className="prose prose-sm max-w-none prose-headings:font-playfair prose-headings:text-primary prose-p:text-muted-foreground prose-p:leading-relaxed space-y-3">
              {regulationParas.map((para, i) => {
                if (isRegulationMainHeading(para, i)) {
                  return (
                    <h3 key={i} className="font-bold text-primary text-base mt-6 mb-2 first:mt-0">
                      {para}
                    </h3>
                  )
                }
                if (isRegulationSubheading(para)) {
                  return (
                    <p key={i} className="font-semibold text-foreground mt-4 mb-1">
                      {para}
                    </p>
                  )
                }
                return (
                  <p key={i} className="text-sm">
                    {para}
                  </p>
                )
              })}
            </div>
          </div>

          <div className="text-center pt-4 flex flex-wrap justify-center gap-3">
            <a
              href={ENGLISH_NIZOM_DOCX_HREF}
              download
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm"
            >
              <Download className="w-4 h-4" />
              {t.regulations.downloadEn}
            </a>
            <a href="/regulations.docx" download className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm">
              <Download className="w-4 h-4" />
              {t.regulations.downloadUz}
            </a>
          </div>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
