'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { useState, useRef } from 'react'
import { COUNTRIES } from '@/lib/countries'
import {
  Upload,
  CheckCircle,
  AlertCircle,
  FileText,
  X,
  Loader2,
} from 'lucide-react'
import Link from 'next/link'

interface ContestantForm {
  fullName: string
  dateOfBirth: string
  gender: string
  passportNumber: string
  passportExpiryDate: string
  tshirtSize: string
  specialRequirements: string
  passportScan: File | null
  photo: File | null
  consentForm: File | null
}

interface PersonDetailsForm {
  fullName: string
  email: string
  phoneCode: string
  phone: string
  dateOfBirth: string
  gender: string
  passportNumber: string
  passportExpiryDate: string
  tshirtSize: string
  specialRequirements: string
  passportScan: File | null
  photo: File | null
}

const EMPTY_CONTESTANT: ContestantForm = {
  fullName: '',
  dateOfBirth: '',
  gender: '',
  passportNumber: '',
  passportExpiryDate: '',
  tshirtSize: '',
  specialRequirements: '',
  passportScan: null,
  photo: null,
  consentForm: null,
}

const T_SHIRT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function RegisterPage() {
  const { t } = useTranslation()
  const formRef = useRef<HTMLFormElement>(null)

  const [country, setCountry] = useState('')
  const [delegationName, setDelegationName] = useState('')
  const [leaderName, setLeaderName] = useState('')
  const [leaderEmail, setLeaderEmail] = useState('')
  const [leaderPhoneCode, setLeaderPhoneCode] = useState('+998')
  const [leaderPhone, setLeaderPhone] = useState('')
  const [leaderDateOfBirth, setLeaderDateOfBirth] = useState('')
  const [leaderGender, setLeaderGender] = useState('')
  const [leaderPassportNumber, setLeaderPassportNumber] = useState('')
  const [leaderPassportExpiryDate, setLeaderPassportExpiryDate] = useState('')
  const [leaderTshirtSize, setLeaderTshirtSize] = useState('')
  const [leaderSpecialRequirements, setLeaderSpecialRequirements] = useState('')
  const [leaderPassport, setLeaderPassport] = useState<File | null>(null)
  const [leaderPhoto, setLeaderPhoto] = useState<File | null>(null)
  const [observers, setObservers] = useState<PersonDetailsForm[]>([])
  const [numContestants, setNumContestants] = useState(1)
  const [contestants, setContestants] = useState<ContestantForm[]>([{ ...EMPTY_CONTESTANT }])
  const [confirmAccurate, setConfirmAccurate] = useState(false)
  const [agreeRules, setAgreeRules] = useState(false)
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const phoneCodes = [...new Set(COUNTRIES.map(c => c.phoneCode))].sort((a, b) =>
    parseInt(a.replace('+', '')) - parseInt(b.replace('+', ''))
  )

  const EMPTY_PERSON: PersonDetailsForm = {
    fullName: '',
    email: '',
    phoneCode: '+998',
    phone: '',
    dateOfBirth: '',
    gender: '',
    passportNumber: '',
    passportExpiryDate: '',
    tshirtSize: '',
    specialRequirements: '',
    passportScan: null,
    photo: null,
  }

  function handleNumContestantsChange(value: number) {
    setNumContestants(value)
    setContestants(prev => {
      if (value > prev.length) {
        return [...prev, ...Array.from({ length: value - prev.length }, () => ({ ...EMPTY_CONTESTANT }))]
      }
      return prev.slice(0, value)
    })
  }

  function updateContestant(index: number, field: keyof ContestantForm, value: string | File | null) {
    setContestants(prev => prev.map((c, i) => i === index ? { ...c, [field]: value } : c))
  }

  function addObserver() {
    setObservers(prev => [...prev, { ...EMPTY_PERSON }])
  }

  function removeObserver(index: number) {
    setObservers(prev => prev.filter((_, i) => i !== index))
  }

  function updateObserver(index: number, field: keyof PersonDetailsForm, value: string | File | null) {
    setObservers(prev => prev.map((o, i) => i === index ? { ...o, [field]: value } : o))
  }

  async function uploadRegistrationFile(file: File, uploadPath: string): Promise<string> {
    const uploadData = new FormData()
    uploadData.set('file', file)
    uploadData.set('uploadPath', uploadPath)

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: uploadData,
    })

    const result = await response.json()
    if (!response.ok || !result.success || !result.publicUrl) {
      throw new Error(result.error || 'File upload failed')
    }
    return result.publicUrl as string
  }

  function createUploadSessionPath(): string {
    const countryPart = country.trim().replace(/\s+/g, '-').toLowerCase() || 'unknown-country'
    const randomPart = crypto.randomUUID().slice(0, 8)
    return `${Date.now()}_${countryPart}_${randomPart}`
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    const uploadSessionPath = createUploadSessionPath()
    const formData = new FormData()

    formData.set('country', country)
    formData.set('uploadSessionPath', uploadSessionPath)
    formData.set('delegationName', delegationName)
    formData.set('leaderName', leaderName)
    formData.set('leaderEmail', leaderEmail)
    formData.set('leaderPhoneCode', leaderPhoneCode)
    formData.set('leaderPhone', leaderPhone)
    formData.set('leaderDateOfBirth', leaderDateOfBirth)
    formData.set('leaderGender', leaderGender)
    formData.set('leaderPassportNumber', leaderPassportNumber)
    formData.set('leaderPassportExpiryDate', leaderPassportExpiryDate)
    formData.set('leaderTshirtSize', leaderTshirtSize)
    formData.set('leaderSpecialRequirements', leaderSpecialRequirements)
    formData.set('numObservers', String(observers.length))
    formData.set('numContestants', String(numContestants))

    try {
      if (leaderPassport) {
        const leaderPassportUrl = await uploadRegistrationFile(
          leaderPassport,
          `${uploadSessionPath}/leader/passport`
        )
        formData.set('leaderPassportUrl', leaderPassportUrl)
      }
      if (leaderPhoto) {
        const leaderPhotoUrl = await uploadRegistrationFile(
          leaderPhoto,
          `${uploadSessionPath}/leader/photo`
        )
        formData.set('leaderPhotoUrl', leaderPhotoUrl)
      }

      for (let i = 0; i < observers.length; i++) {
        const observer = observers[i]
        formData.set(`observer_${i}_fullName`, observer.fullName)
        formData.set(`observer_${i}_email`, observer.email)
        formData.set(`observer_${i}_phoneCode`, observer.phoneCode)
        formData.set(`observer_${i}_phone`, observer.phone)
        formData.set(`observer_${i}_dateOfBirth`, observer.dateOfBirth)
        formData.set(`observer_${i}_gender`, observer.gender)
        formData.set(`observer_${i}_passportNumber`, observer.passportNumber)
        formData.set(`observer_${i}_passportExpiryDate`, observer.passportExpiryDate)
        formData.set(`observer_${i}_tshirtSize`, observer.tshirtSize)
        formData.set(`observer_${i}_specialRequirements`, observer.specialRequirements)

        if (observer.passportScan) {
          const passportUrl = await uploadRegistrationFile(
            observer.passportScan,
            `${uploadSessionPath}/observer-${i + 1}/passport`
          )
          formData.set(`observer_${i}_passportScanUrl`, passportUrl)
        }
        if (observer.photo) {
          const photoUrl = await uploadRegistrationFile(
            observer.photo,
            `${uploadSessionPath}/observer-${i + 1}/photo`
          )
          formData.set(`observer_${i}_photoUrl`, photoUrl)
        }
      }

      for (let i = 0; i < contestants.length; i++) {
        const contestant = contestants[i]
        formData.set(`contestant_${i}_fullName`, contestant.fullName)
        formData.set(`contestant_${i}_dateOfBirth`, contestant.dateOfBirth)
        formData.set(`contestant_${i}_gender`, contestant.gender)
        formData.set(`contestant_${i}_passportNumber`, contestant.passportNumber)
        formData.set(`contestant_${i}_passportExpiryDate`, contestant.passportExpiryDate)
        formData.set(`contestant_${i}_tshirtSize`, contestant.tshirtSize)
        formData.set(`contestant_${i}_specialRequirements`, contestant.specialRequirements)

        if (contestant.passportScan) {
          const passportUrl = await uploadRegistrationFile(
            contestant.passportScan,
            `${uploadSessionPath}/contestant-${i + 1}/passport`
          )
          formData.set(`contestant_${i}_passportScanUrl`, passportUrl)
        }
        if (contestant.photo) {
          const photoUrl = await uploadRegistrationFile(
            contestant.photo,
            `${uploadSessionPath}/contestant-${i + 1}/photo`
          )
          formData.set(`contestant_${i}_photoUrl`, photoUrl)
        }
        if (contestant.consentForm) {
          const consentUrl = await uploadRegistrationFile(
            contestant.consentForm,
            `${uploadSessionPath}/contestant-${i + 1}/consent`
          )
          formData.set(`contestant_${i}_consentFormUrl`, consentUrl)
        }
      }

      const response = await fetch('/api/register', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
      } else {
        setStatus('error')
        setErrorMessage(result.error || '')
      }
    } catch {
      setStatus('error')
      setErrorMessage('')
    }
  }

  if (status === 'success') {
    return (
      <PageLayout title={t.register.title} subtitle={t.register.subtitle}>
        <SectionContainer>
          <div className="max-w-2xl mx-auto text-center py-16">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-playfair font-bold text-primary mb-4">
              {t.register.successTitle}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t.register.successMessage}
            </p>
          </div>
        </SectionContainer>
      </PageLayout>
    )
  }

  return (
    <PageLayout title={t.register.title} subtitle={t.register.subtitle}>
      <SectionContainer>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto space-y-10"
        >
          {/* General Information */}
          <FormSection title={t.register.generalInfo}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label required>{t.register.country}</Label>
                <select
                  value={country}
                  onChange={e => setCountry(e.target.value)}
                  required
                  className="form-input"
                >
                  <option value="">{t.register.selectCountry}</option>
                  {COUNTRIES.map(c => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label required>{t.register.delegationName}</Label>
                <input
                  type="text"
                  value={delegationName}
                  onChange={e => setDelegationName(e.target.value)}
                  required
                  className="form-input"
                />
              </div>
            </div>
          </FormSection>

          {/* Team Leader */}
          <FormSection title={t.register.teamLeader}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label required>{t.register.leaderName}</Label>
                <input
                  type="text"
                  value={leaderName}
                  onChange={e => setLeaderName(e.target.value)}
                  required
                  className="form-input"
                />
              </div>
              <div>
                <Label required>{t.register.leaderEmail}</Label>
                <input
                  type="email"
                  value={leaderEmail}
                  onChange={e => setLeaderEmail(e.target.value)}
                  required
                  className="form-input"
                />
              </div>
              <div className="md:col-span-2">
                <Label required>{t.register.leaderPhone}</Label>
                <div className="flex gap-3">
                  <select
                    value={leaderPhoneCode}
                    onChange={e => setLeaderPhoneCode(e.target.value)}
                    className="form-input w-28 flex-shrink-0"
                  >
                    {phoneCodes.map(code => (
                      <option key={code} value={code}>{code}</option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    value={leaderPhone}
                    onChange={e => setLeaderPhone(e.target.value)}
                    required
                    className="form-input flex-1"
                    placeholder="XX XXX XX XX"
                  />
                </div>
              </div>

              <div>
                <Label required>{t.register.dateOfBirth}</Label>
                <input
                  type="date"
                  value={leaderDateOfBirth}
                  onChange={e => setLeaderDateOfBirth(e.target.value)}
                  required
                  className="form-input"
                />
              </div>

              <div>
                <Label required>{t.register.gender}</Label>
                <select
                  value={leaderGender}
                  onChange={e => setLeaderGender(e.target.value)}
                  required
                  className="form-input"
                >
                  <option value="">—</option>
                  <option value="male">{t.register.male}</option>
                  <option value="female">{t.register.female}</option>
                  <option value="other">{t.register.other}</option>
                </select>
              </div>

              <div>
                <Label required>{t.register.passportNumber}</Label>
                <input
                  type="text"
                  value={leaderPassportNumber}
                  onChange={e => setLeaderPassportNumber(e.target.value)}
                  required
                  className="form-input"
                />
              </div>

              <div>
                <Label required>{t.register.passportExpiry}</Label>
                <input
                  type="date"
                  value={leaderPassportExpiryDate}
                  onChange={e => setLeaderPassportExpiryDate(e.target.value)}
                  required
                  className="form-input"
                />
              </div>

              <div>
                <Label required>{t.register.tshirtSize}</Label>
                <select
                  value={leaderTshirtSize}
                  onChange={e => setLeaderTshirtSize(e.target.value)}
                  required
                  className="form-input"
                >
                  <option value="">—</option>
                  {T_SHIRT_SIZES.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <Label>{t.register.specialRequirements}</Label>
                <p className="text-xs text-muted-foreground mb-1.5">{t.register.specialRequirementsHint}</p>
                <textarea
                  value={leaderSpecialRequirements}
                  onChange={e => setLeaderSpecialRequirements(e.target.value)}
                  rows={2}
                  className="form-input resize-none"
                />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="text-sm font-semibold text-primary mb-4">{t.register.fileUploads}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FileUpload
                  label={t.register.passportScan}
                  file={leaderPassport}
                  onFileChange={setLeaderPassport}
                  accept=".pdf,.jpg,.jpeg"
                  t={t}
                  required
                />
                <FileUpload
                  label={t.register.idPhoto}
                  file={leaderPhoto}
                  onFileChange={setLeaderPhoto}
                  accept=".jpg,.jpeg,.png"
                  t={t}
                  required
                />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-primary">{t.register.observers}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{t.register.accompanyingHint}</p>
                </div>
                <button
                  type="button"
                  onClick={addObserver}
                  className="px-4 py-2.5 bg-muted rounded-lg text-sm font-medium text-primary hover:bg-muted/80 transition-colors"
                >
                  {t.register.addObserver}
                </button>
              </div>

              {observers.length > 0 && (
                <div className="mt-5 space-y-6">
                  {observers.map((observer, index) => (
                    <ObserverSection
                      key={index}
                      index={index}
                      observer={observer}
                      phoneCodes={phoneCodes}
                      updateObserver={updateObserver}
                      removeObserver={removeObserver}
                      t={t}
                    />
                  ))}
                </div>
              )}
            </div>
          </FormSection>

          {/* Contestant Details */}
          <FormSection title={t.register.contestantDetails}>
            <div className="mb-6 max-w-xs">
              <Label required>{t.register.numContestants}</Label>
              <select
                value={numContestants}
                onChange={e => handleNumContestantsChange(parseInt(e.target.value))}
                className="form-input"
              >
                {[1, 2, 3, 4].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <div className="space-y-8">
              {contestants.map((contestant, index) => (
                <ContestantSection
                  key={index}
                  index={index}
                  contestant={contestant}
                  updateContestant={updateContestant}
                  t={t}
                />
              ))}
            </div>
          </FormSection>

          {/* Submission */}
          <FormSection title={t.register.submission}>
            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={confirmAccurate}
                  onChange={e => setConfirmAccurate(e.target.checked)}
                  required
                  className="mt-1 h-5 w-5 rounded border-border text-accent accent-accent cursor-pointer"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {t.register.confirmAccurate}
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreeRules}
                  onChange={e => setAgreeRules(e.target.checked)}
                  required
                  className="mt-1 h-5 w-5 rounded border-border text-accent accent-accent cursor-pointer"
                />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                  {t.register.agreeRules}{' '}
                  <Link
                    href="/regulations"
                    className="text-accent underline hover:text-accent/80"
                    target="_blank"
                  >
                    {t.register.viewRules}
                  </Link>
                </span>
              </label>
            </div>

            {status === 'error' && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-red-800">{t.register.errorTitle}</p>
                  <p className="text-sm text-red-600">{errorMessage || t.register.errorMessage}</p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting' || !confirmAccurate || !agreeRules}
              className="mt-6 w-full bg-primary text-primary-foreground py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t.register.submitting}
                </>
              ) : (
                t.register.submitRegistration
              )}
            </button>
          </FormSection>
        </form>
      </SectionContainer>
    </PageLayout>
  )
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
      <h3 className="text-xl font-playfair font-bold text-primary mb-6 pb-3 border-b border-border">
        {title}
      </h3>
      {children}
    </div>
  )
}

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-semibold text-primary mb-1.5">
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  )
}

function FileUpload({
  label,
  file,
  onFileChange,
  accept,
  t,
  required,
}: {
  label: string
  file: File | null
  onFileChange: (f: File | null) => void
  accept: string
  t: ReturnType<typeof useTranslation>['t']
  required?: boolean
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div>
      <Label required={required}>{label}</Label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="px-4 py-2.5 bg-muted rounded-lg text-sm font-medium text-primary hover:bg-muted/80 transition-colors flex items-center gap-2 flex-shrink-0"
        >
          <Upload className="w-4 h-4" />
          {t.register.chooseFile}
        </button>
        {file ? (
          <div className="flex items-center gap-2 text-sm text-foreground min-w-0">
            <FileText className="w-4 h-4 text-accent flex-shrink-0" />
            <span className="truncate">{file.name}</span>
            <button
              type="button"
              onClick={() => {
                onFileChange(null)
                if (inputRef.current) inputRef.current.value = ''
              }}
              className="text-muted-foreground hover:text-red-500 flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">{t.register.noFileChosen}</span>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={e => onFileChange(e.target.files?.[0] || null)}
        required={required}
        className="hidden"
      />
    </div>
  )
}

function ContestantSection({
  index,
  contestant,
  updateContestant,
  t,
}: {
  index: number
  contestant: ContestantForm
  updateContestant: (index: number, field: keyof ContestantForm, value: string | File | null) => void
  t: ReturnType<typeof useTranslation>['t']
}) {
  return (
    <div className="bg-muted/30 rounded-lg p-5 sm:p-6 border border-border/50">
      <h4 className="text-lg font-playfair font-semibold text-primary mb-5">
        {t.register.contestant} {index + 1}
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <Label required>{t.register.fullName}</Label>
          <input
            type="text"
            value={contestant.fullName}
            onChange={e => updateContestant(index, 'fullName', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.dateOfBirth}</Label>
          <input
            type="date"
            value={contestant.dateOfBirth}
            onChange={e => updateContestant(index, 'dateOfBirth', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.gender}</Label>
          <select
            value={contestant.gender}
            onChange={e => updateContestant(index, 'gender', e.target.value)}
            required
            className="form-input"
          >
            <option value="">—</option>
            <option value="male">{t.register.male}</option>
            <option value="female">{t.register.female}</option>
            <option value="other">{t.register.other}</option>
          </select>
        </div>

        <div>
          <Label required>{t.register.passportNumber}</Label>
          <input
            type="text"
            value={contestant.passportNumber}
            onChange={e => updateContestant(index, 'passportNumber', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.passportExpiry}</Label>
          <input
            type="date"
            value={contestant.passportExpiryDate}
            onChange={e => updateContestant(index, 'passportExpiryDate', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.tshirtSize}</Label>
          <select
            value={contestant.tshirtSize}
            onChange={e => updateContestant(index, 'tshirtSize', e.target.value)}
            required
            className="form-input"
          >
            <option value="">—</option>
            {T_SHIRT_SIZES.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <Label>{t.register.specialRequirements}</Label>
          <p className="text-xs text-muted-foreground mb-1.5">{t.register.specialRequirementsHint}</p>
          <textarea
            value={contestant.specialRequirements}
            onChange={e => updateContestant(index, 'specialRequirements', e.target.value)}
            rows={2}
            className="form-input resize-none"
          />
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-border/50">
        <h5 className="text-sm font-semibold text-primary mb-4">{t.register.contestantFiles}</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FileUpload
            label={t.register.passportScan}
            file={contestant.passportScan}
            onFileChange={f => updateContestant(index, 'passportScan', f)}
            accept=".pdf,.jpg,.jpeg"
            t={t}
            required
          />
          <FileUpload
            label={t.register.idPhoto}
            file={contestant.photo}
            onFileChange={f => updateContestant(index, 'photo', f)}
            accept=".jpg,.jpeg,.png"
            t={t}
            required
          />
          <div className="md:col-span-2">
            <FileUpload
              label={t.register.consentForm}
              file={contestant.consentForm}
              onFileChange={f => updateContestant(index, 'consentForm', f)}
              accept=".pdf"
              t={t}
              required
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function ObserverSection({
  index,
  observer,
  phoneCodes,
  updateObserver,
  removeObserver,
  t,
}: {
  index: number
  observer: PersonDetailsForm
  phoneCodes: string[]
  updateObserver: (index: number, field: keyof PersonDetailsForm, value: string | File | null) => void
  removeObserver: (index: number) => void
  t: ReturnType<typeof useTranslation>['t']
}) {
  return (
    <div className="bg-muted/30 rounded-lg p-5 sm:p-6 border border-border/50">
      <div className="flex items-start justify-between gap-4 mb-5">
        <h4 className="text-lg font-playfair font-semibold text-primary">
          {t.register.observers} {index + 1}
        </h4>
        <button
          type="button"
          onClick={() => removeObserver(index)}
          className="text-sm font-medium text-muted-foreground hover:text-red-600 transition-colors"
        >
          {t.register.removeObserver}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <Label required>{t.register.observerName}</Label>
          <input
            type="text"
            value={observer.fullName}
            onChange={e => updateObserver(index, 'fullName', e.target.value)}
            required
            className="form-input"
          />
        </div>
        <div>
          <Label required>{t.register.observerEmail}</Label>
          <input
            type="email"
            value={observer.email}
            onChange={e => updateObserver(index, 'email', e.target.value)}
            required
            className="form-input"
          />
        </div>
        <div className="md:col-span-2">
          <Label required>{t.register.observerPhone}</Label>
          <div className="flex gap-3">
            <select
              value={observer.phoneCode}
              onChange={e => updateObserver(index, 'phoneCode', e.target.value)}
              className="form-input w-28 flex-shrink-0"
              required
            >
              {phoneCodes.map(code => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>
            <input
              type="tel"
              value={observer.phone}
              onChange={e => updateObserver(index, 'phone', e.target.value)}
              required
              className="form-input flex-1"
              placeholder="XX XXX XX XX"
            />
          </div>
        </div>

        <div>
          <Label required>{t.register.dateOfBirth}</Label>
          <input
            type="date"
            value={observer.dateOfBirth}
            onChange={e => updateObserver(index, 'dateOfBirth', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.gender}</Label>
          <select
            value={observer.gender}
            onChange={e => updateObserver(index, 'gender', e.target.value)}
            required
            className="form-input"
          >
            <option value="">—</option>
            <option value="male">{t.register.male}</option>
            <option value="female">{t.register.female}</option>
            <option value="other">{t.register.other}</option>
          </select>
        </div>

        <div>
          <Label required>{t.register.passportNumber}</Label>
          <input
            type="text"
            value={observer.passportNumber}
            onChange={e => updateObserver(index, 'passportNumber', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.passportExpiry}</Label>
          <input
            type="date"
            value={observer.passportExpiryDate}
            onChange={e => updateObserver(index, 'passportExpiryDate', e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div>
          <Label required>{t.register.tshirtSize}</Label>
          <select
            value={observer.tshirtSize}
            onChange={e => updateObserver(index, 'tshirtSize', e.target.value)}
            required
            className="form-input"
          >
            <option value="">—</option>
            {T_SHIRT_SIZES.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <Label>{t.register.specialRequirements}</Label>
          <p className="text-xs text-muted-foreground mb-1.5">{t.register.specialRequirementsHint}</p>
          <textarea
            value={observer.specialRequirements}
            onChange={e => updateObserver(index, 'specialRequirements', e.target.value)}
            rows={2}
            className="form-input resize-none"
          />
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-border/50">
        <h5 className="text-sm font-semibold text-primary mb-4">{t.register.fileUploads}</h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FileUpload
            label={t.register.passportScan}
            file={observer.passportScan}
            onFileChange={f => updateObserver(index, 'passportScan', f)}
            accept=".pdf,.jpg,.jpeg"
            t={t}
            required
          />
          <FileUpload
            label={t.register.idPhoto}
            file={observer.photo}
            onFileChange={f => updateObserver(index, 'photo', f)}
            accept=".jpg,.jpeg,.png"
            t={t}
            required
          />
        </div>
      </div>
    </div>
  )
}
