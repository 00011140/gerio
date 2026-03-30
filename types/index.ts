export type Language = 'en' | 'uz' | 'ru'

export interface CommitteeMember {
  name: string
  photo?: string
  position: string
  positionUz: string
  positionRu: string
  organization: string
  organizationUz: string
  organizationRu: string
}

export interface TimelineEvent {
  date: string
  title: string
  titleUz: string
  titleRu: string
  description: string
  descriptionUz: string
  descriptionRu: string
}

export interface NewsArticle {
  id: number
  title: string
  titleUz: string
  titleRu: string
  date: string
  excerpt: string
  excerptUz: string
  excerptRu: string
}

export interface ContactOrganization {
  name: string
  nameUz: string
  nameRu: string
  address: string
  phone: string
  email: string
}

export interface Regulation {
  chapter: number
  title: string
  titleUz: string
  titleRu: string
  content: string
  contentUz: string
  contentRu: string
}

export interface NavLink {
  href: string
  labelKey: string
}
