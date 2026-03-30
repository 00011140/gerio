'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { Download, MapPin, Hotel, Building2, Globe, AlertCircle, Calendar, Users, GraduationCap, Gavel } from 'lucide-react'

type LangStr = { en: string; uz: string; ru: string }

type ScheduleEvent = {
  time: string
  timeUz: string
  timeRu: string
  judges: LangStr
  leaders: LangStr
  participants: LangStr
}

type ScheduleDay = {
  date: string
  dayLabel: LangStr
  events: ScheduleEvent[]
  note?: LangStr
}

const SCHEDULE: ScheduleDay[] = [
  {
    date: '4.05.2026',
    dayLabel: { en: 'Day 1 — Arrival', uz: '1-kun — Kelish', ru: 'День 1 — Прибытие' },
    events: [
      { time: 'Throughout the day', timeUz: 'Kun davomida', timeRu: 'В течение дня', judges: { en: 'Hotel check-in', uz: 'Mehmonxonaga joylashish', ru: 'Заселение в отель' }, leaders: { en: 'Hotel check-in', uz: 'Mehmonxonaga joylashish', ru: 'Заселение в отель' }, participants: { en: 'Hotel check-in', uz: 'Mehmonxonaga joylashish', ru: 'Заселение в отель' } },
      { time: '09:00–12:00', timeUz: '09:00–12:00', timeRu: '09:00–12:00', judges: { en: 'Working on Olympiad tasks', uz: 'Olimpiada topshiriqlari ustida ishlash', ru: 'Работа над заданиями олимпиады' }, leaders: { en: 'Working on Olympiad tasks', uz: 'Olimpiada topshiriqlari ustida ishlash', ru: 'Работа над заданиями олимпиады' }, participants: { en: 'Free time', uz: 'Bo\'sh vaqt', ru: 'Свободное время' } },
      { time: '12:00–13:30', timeUz: '12:00–13:30', timeRu: '12:00–13:30', judges: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' }, leaders: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' }, participants: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' } },
      { time: '14:30–17:30', timeUz: '14:30–17:30', timeRu: '14:30–17:30', judges: { en: 'Working on Olympiad tasks', uz: 'Olimpiada topshiriqlari ustida ishlash', ru: 'Работа над заданиями олимпиады' }, leaders: { en: 'Working on Olympiad tasks', uz: 'Olimpiada topshiriqlari ustida ishlash', ru: 'Работа над заданиями олимпиады' }, participants: { en: 'City tour', uz: 'Shahar bo‘ylab sayohat', ru: 'Экскурсия по городу' } },
      { time: '18:00–19:00', timeUz: '18:00–19:00', timeRu: '18:00–19:00', judges: { en: 'Dinner', uz: 'Kechki ovqat', ru: 'Ужин' }, leaders: { en: 'Dinner', uz: 'Kechki ovqat', ru: 'Ужин' }, participants: { en: 'Dinner', uz: 'Kechki ovqat', ru: 'Ужин' } },
      { time: '20:00–22:00', timeUz: '20:00–22:00', timeRu: '20:00–22:00', judges: { en: 'Meeting: Judges and Team Leaders', uz: 'Yig‘ilish: hakamlar va jamoa rahbarlari', ru: 'Встреча: жюри и руководители команд' }, leaders: { en: 'Meeting: Judges and Team Leaders', uz: 'Yig‘ilish: hakamlar va jamoa rahbarlari', ru: 'Встреча: жюри и руководители команд' }, participants: { en: 'Free time, preparation for Round 1', uz: 'Bo‘sh vaqt, 1-turga tayyorgarlik', ru: 'Свободное время, подготовка к 1-му туру' } },
    ],
  },
  {
    date: '5.05.2026',
    dayLabel: { en: 'Day 2 — Opening & Round 1', uz: '2-kun — Ochilish va 1-tur', ru: 'День 2 — Открытие и 1-й тур' },
    events: [
      { time: '07:00–08:00', timeUz: '07:00–08:00', timeRu: '07:00–08:00', judges: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' }, leaders: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' }, participants: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' } },
      { time: '08:00–09:00', timeUz: '08:00–09:00', timeRu: '08:00–09:00', judges: { en: 'Working on tasks', uz: 'Topshiriqlar ustida ishlash', ru: 'Работа над заданиями' }, leaders: { en: 'Transfer to the school', uz: 'Maktabga transfer', ru: 'Трансфер в школу' }, participants: { en: 'Transfer to the school', uz: 'Maktabga transfer', ru: 'Трансфер в школу' } },
      { time: '09:00–10:00', timeUz: '09:00–10:00', timeRu: '09:00–10:00', judges: { en: 'Olympiad opening ceremony', uz: 'Olimpiadaning ochilish marosimi', ru: 'Церемония открытия олимпиады' }, leaders: { en: 'Olympiad opening ceremony', uz: 'Olimpiadaning ochilish marosimi', ru: 'Церемония открытия олимпиады' }, participants: { en: 'Olympiad opening ceremony', uz: 'Olimpiadaning ochilish marosimi', ru: 'Церемония открытия олимпиады' } },
      { time: '10:00–13:00', timeUz: '10:00–13:00', timeRu: '10:00–13:00', judges: { en: 'Olympiad Round 1', uz: 'Olimpiada 1-tur', ru: 'Олимпиада — 1-й тур' }, leaders: { en: 'Visit to “New Uzbekistan” University', uz: '“Yangi O‘zbekiston” universitetiga tashrif', ru: 'Посещение университета «Новый Узбекистан»' }, participants: { en: 'Olympiad Round 1', uz: 'Olimpiada 1-tur', ru: 'Олимпиада — 1-й тур' } },
      { time: '13:00–14:00', timeUz: '13:00–14:00', timeRu: '13:00–14:00', judges: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' }, leaders: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' }, participants: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' } },
      { time: '14:00–18:00', timeUz: '14:00–18:00', timeRu: '14:00–18:00', judges: { en: 'Checking Olympiad papers', uz: 'Olimpiada ishlarini tekshirish', ru: 'Проверка работ олимпиады' }, leaders: { en: 'Visit to Islamic Civilization Center in Uzbekistan', uz: 'O‘zbekistondagi Islom sivilizatsiyasi markaziga tashrif', ru: 'Посещение Центра исламской цивилизации в Узбекистане' }, participants: { en: 'Visit to Islamic Civilization Center in Uzbekistan', uz: 'O‘zbekistondagi Islom sivilizatsiyasi markaziga tashrif', ru: 'Посещение Центра исламской цивилизации в Узбекистане' } },
      { time: '18:00–19:00', timeUz: '18:00–19:00', timeRu: '18:00–19:00', judges: { en: 'Dinner', uz: 'Kechki ovqat', ru: 'Ужин' }, leaders: { en: 'Dinner', uz: 'Kechki ovqat', ru: 'Ужин' }, participants: { en: 'Dinner', uz: 'Kechki ovqat', ru: 'Ужин' } },
      { time: '19:00–21:00', timeUz: '19:00–21:00', timeRu: '19:00–21:00', judges: { en: 'Arbitration', uz: 'Apellyatsiya / arbitratsiya', ru: 'Арбитраж / апелляция' }, leaders: { en: 'Arbitration', uz: 'Apellyatsiya / arbitratsiya', ru: 'Арбитраж / апелляция' }, participants: { en: 'Free time, preparation for Round 2', uz: 'Bo‘sh vaqt, 2-turga tayyorgarlik', ru: 'Свободное время, подготовка ко 2-му туру' } },
    ],
  },
  {
    date: '6.05.2026',
    dayLabel: { en: 'Day 3 — Round 2 & Ceremony', uz: '3-kun — 2-tur va marosim', ru: 'День 3 — 2-й тур и церемония' },
    events: [
      { time: '06:00–07:00', timeUz: '06:00–07:00', timeRu: '06:00–07:00', judges: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' }, leaders: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' }, participants: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' } },
      { time: '07:00–08:00', timeUz: '07:00–08:00', timeRu: '07:00–08:00', judges: { en: 'Working on tasks', uz: 'Topshiriqlar ustida ishlash', ru: 'Работа над заданиями' }, leaders: { en: 'Transfer to the school', uz: 'Maktabga transfer', ru: 'Трансфер в школу' }, participants: { en: 'Transfer to the school', uz: 'Maktabga transfer', ru: 'Трансфер в школу' } },
      { time: '08:00–11:00', timeUz: '08:00–11:00', timeRu: '08:00–11:00', judges: { en: 'Olympiad Round 2', uz: 'Olimpiada 2-tur', ru: 'Олимпиада — 2-й тур' }, leaders: { en: 'Visit to the Presidential School in Tashkent', uz: 'Toshkentdagi Prezident maktabiga tashrif', ru: 'Посещение Президентской школы в Ташкенте' }, participants: { en: 'Olympiad Round 2', uz: 'Olimpiada 2-tur', ru: 'Олимпиада — 2-й тур' } },
      { time: '11:00–15:00', timeUz: '11:00–15:00', timeRu: '11:00–15:00', judges: { en: 'Checking Olympiad papers', uz: 'Olimpiada ishlarini tekshirish', ru: 'Проверка работ олимпиады' }, leaders: { en: 'Visit to Victory Park Memorial Complex', uz: 'G‘alaba bog‘i yodgorlik majmuasiga tashrif', ru: 'Посещение мемориального комплекса «Парк Победы»' }, participants: { en: 'Visit to Victory Park Memorial Complex', uz: 'G‘alaba bog‘i yodgorlik majmuasiga tashrif', ru: 'Посещение мемориального комплекса «Парк Победы»' } },
      { time: '14:00–15:00', timeUz: '14:00–15:00', timeRu: '14:00–15:00', judges: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' }, leaders: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' }, participants: { en: 'Lunch', uz: 'Tushlik', ru: 'Обед' } },
      { time: '15:00–17:00', timeUz: '15:00–17:00', timeRu: '15:00–17:00', judges: { en: 'Arbitration', uz: 'Apellyatsiya / arbitratsiya', ru: 'Арбитраж / апелляция' }, leaders: { en: 'Arbitration', uz: 'Apellyatsiya / arbitratsiya', ru: 'Арбитраж / апелляция' }, participants: { en: 'Free time', uz: 'Bo‘sh vaqt', ru: 'Свободное время' } },
      { time: '17:00–18:00', timeUz: '17:00–18:00', timeRu: '17:00–18:00', judges: { en: 'Olympiad awarding ceremony', uz: 'Olimpiadani taqdirlash marosimi', ru: 'Церемония награждения олимпиады' }, leaders: { en: 'Olympiad awarding ceremony', uz: 'Olimpiadani taqdirlash marosimi', ru: 'Церемония награждения олимпиады' }, participants: { en: 'Olympiad awarding ceremony', uz: 'Olimpiadani taqdirlash marosimi', ru: 'Церемония награждения олимпиады' } },
      { time: '18:00–21:00', timeUz: '18:00–21:00', timeRu: '18:00–21:00', judges: { en: 'Closing banquet', uz: 'Yakuniy banket', ru: 'Заключительный банкет' }, leaders: { en: 'Closing banquet', uz: 'Yakuniy banket', ru: 'Заключительный банкет' }, participants: { en: 'Closing banquet', uz: 'Yakuniy banket', ru: 'Заключительный банкет' } },
    ],
  },
  {
    date: '7.05.2026',
    dayLabel: { en: 'Day 4 — Departure', uz: '4-kun — Jo‘nab ketish', ru: 'День 4 — Отъезд' },
    events: [
      { time: 'Throughout the day', timeUz: 'Kun davomida', timeRu: 'В течение дня', judges: { en: 'Hotel check-out', uz: 'Mehmonxonadan chiqish', ru: 'Выселение из отеля' }, leaders: { en: 'Hotel check-out', uz: 'Mehmonxonadan chiqish', ru: 'Выселение из отеля' }, participants: { en: 'Hotel check-out', uz: 'Mehmonxonadan chiqish', ru: 'Выселение из отеля' } },
      { time: '08:00–09:00', timeUz: '08:00–09:00', timeRu: '08:00–09:00', judges: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' }, leaders: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' }, participants: { en: 'Breakfast', uz: 'Nonushta', ru: 'Завтрак' } },
    ],
  },
]

function useLang() {
  const { language } = useTranslation()
  return (obj: LangStr) => obj[language as keyof LangStr] || obj.en
}

function RoleIcon({ role }: { role: 'judges' | 'leaders' | 'participants' }) {
  const cls = 'w-4 h-4 shrink-0'
  if (role === 'judges') return <Gavel className={cls} />
  if (role === 'leaders') return <Users className={cls} />
  return <GraduationCap className={cls} />
}

const ROLE_COLORS = {
  judges: 'bg-amber-50 border-amber-200 text-amber-900',
  leaders: 'bg-blue-50 border-blue-200 text-blue-900',
  participants: 'bg-emerald-50 border-emerald-200 text-emerald-900',
} as const

const ROLE_BADGE = {
  judges: 'bg-amber-100 text-amber-800',
  leaders: 'bg-blue-100 text-blue-800',
  participants: 'bg-emerald-100 text-emerald-800',
} as const

export default function ProgramPage() {
  const { t, language } = useTranslation()
  const loc = useLang()

  const roleLabels = {
    judges: { en: 'Judges', uz: 'Hakamlar', ru: 'Жюри' },
    leaders: { en: 'Team Leaders', uz: 'Jamoa rahbarlari', ru: 'Руководители команд' },
    participants: { en: 'Participants', uz: 'Ishtirokchilar', ru: 'Участники' },
  }

  return (
    <PageLayout title={t.program.title} subtitle={t.program.subtitle}>
      {/* Info cards + Download */}
      <SectionContainer className="!py-8 sm:!py-10">
        <div className="flex flex-col lg:flex-row gap-4 items-start justify-between">
          <div className="grid sm:grid-cols-2 gap-3 flex-1">
            <InfoCard icon={<Calendar className="w-5 h-5 text-accent" />} label={t.program.dates} value={t.program.datesValue} />
            <InfoCard icon={<MapPin className="w-5 h-5 text-accent" />} label={t.program.venue} value={t.program.venueValue} />
            <InfoCard icon={<Hotel className="w-5 h-5 text-accent" />} label={t.program.accommodation} value={t.program.accommodationValue} />
            <InfoCard icon={<Building2 className="w-5 h-5 text-accent" />} label={t.program.organizer} value={t.program.organizerValue} />
          </div>
          <a
            href="/GERIO-Program.pdf"
            download
            className="flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg font-semibold shrink-0"
          >
            <Download className="w-5 h-5" />
            {t.program.download}
          </a>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          {(['judges', 'leaders', 'participants'] as const).map(role => (
            <span key={role} className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${ROLE_COLORS[role]}`}>
              <RoleIcon role={role} />
              {loc(roleLabels[role])}
            </span>
          ))}
        </div>
      </SectionContainer>

      {/* Schedule days */}
      {SCHEDULE.map((day, di) => (
        <SectionContainer key={di} className={`!py-8 sm:!py-10 ${di % 2 === 1 ? 'bg-secondary/5' : ''}`}>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-base shrink-0">
                {day.date.split('.')[0]}
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-playfair font-bold text-primary">
                  {loc(day.dayLabel)}
                </h2>
                <p className="text-muted-foreground text-xs">{day.date.split('.').reverse().join('.')}</p>
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden lg:block overflow-x-auto rounded-xl border border-border shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="px-3 py-2.5 text-left font-semibold w-[130px]">{t.program.time}</th>
                    {(['judges', 'leaders', 'participants'] as const).map(role => (
                      <th key={role} className="px-3 py-2.5 text-left font-semibold">
                        <span className="inline-flex items-center gap-2">
                          <RoleIcon role={role} />
                          {loc(roleLabels[role])}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {day.events.map((ev, ei) => {
                    const allSame = loc(ev.judges) === loc(ev.leaders) && loc(ev.leaders) === loc(ev.participants)
                    return (
                      <tr key={ei} className={`border-t border-border ${ei % 2 === 0 ? 'bg-white' : 'bg-muted/30'}`}>
                        <td className="px-3 py-2.5 font-mono font-semibold text-primary whitespace-nowrap align-top text-xs">
                          {language === 'uz' ? ev.timeUz : language === 'ru' ? ev.timeRu : ev.time}
                        </td>
                        {allSame ? (
                          <td colSpan={3} className="px-3 py-2.5 text-center font-medium text-primary">
                            {loc(ev.judges)}
                          </td>
                        ) : (
                          <>
                            <td className={`px-3 py-2.5 ${ROLE_COLORS.judges} border-l-2 border-amber-300`}>{loc(ev.judges)}</td>
                            <td className={`px-3 py-2.5 ${ROLE_COLORS.leaders} border-l-2 border-blue-300`}>{loc(ev.leaders)}</td>
                            <td className={`px-3 py-2.5 ${ROLE_COLORS.participants} border-l-2 border-emerald-300`}>{loc(ev.participants)}</td>
                          </>
                        )}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="lg:hidden space-y-2">
              {day.events.map((ev, ei) => {
                const allSame = loc(ev.judges) === loc(ev.leaders) && loc(ev.leaders) === loc(ev.participants)
                return (
                  <div key={ei} className="rounded-lg border border-border bg-white shadow-sm overflow-hidden">
                    <div className="bg-primary/5 px-3 py-1.5 border-b border-border">
                      <span className="font-mono font-semibold text-primary text-xs">
                        {language === 'uz' ? ev.timeUz : language === 'ru' ? ev.timeRu : ev.time}
                      </span>
                    </div>
                    <div className="p-3 space-y-1.5">
                      {allSame ? (
                        <p className="font-medium text-primary">{loc(ev.judges)}</p>
                      ) : (
                        (['judges', 'leaders', 'participants'] as const).map(role => (
                          <div key={role} className={`flex items-start gap-2 px-3 py-2 rounded-lg border ${ROLE_COLORS[role]}`}>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 mt-0.5 ${ROLE_BADGE[role]}`}>
                              <RoleIcon role={role} />
                            </span>
                            <span className="text-sm">{loc(ev[role])}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {day.note && (
              <div className="flex gap-2.5 bg-accent/10 border border-accent/20 rounded-lg p-3 mt-3">
                <AlertCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground leading-relaxed">{loc(day.note)}</p>
              </div>
            )}
          </div>
        </SectionContainer>
      ))}

      {/* Disclaimer */}
      <SectionContainer className="!py-8 sm:!py-10 bg-secondary/5">
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Globe className="w-4 h-4" />
            <p className="text-sm italic">{t.program.note}</p>
          </div>
          <a
            href="/GERIO-Program.pdf"
            download
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-colors font-semibold text-sm"
          >
            <Download className="w-4 h-4" />
            {t.program.download}
          </a>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5 bg-white border border-border rounded-lg p-3 shadow-sm">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="font-medium text-primary text-sm">{value}</p>
      </div>
    </div>
  )
}
