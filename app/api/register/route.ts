import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-server'

interface ContestantData {
  fullName: string
  dateOfBirth: string
  gender: string
  passportNumber: string
  passportExpiryDate: string
  tshirtSize: string
  specialRequirements: string
  passportScanUrl: string | null
  photoUrl: string | null
  consentFormUrl: string | null
}

function getText(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function getFile(formData: FormData, key: string): File | null {
  const value = formData.get(key)
  if (!(value instanceof File) || value.size === 0) return null
  return value
}

async function uploadFile(file: File, path: string): Promise<string | null> {
  try {
    const buffer = Buffer.from(await file.arrayBuffer())
    const { data, error } = await getSupabaseAdmin().storage
      .from('registrations')
      .upload(path, buffer, {
        contentType: file.type,
        upsert: true,
      })

    if (error) {
      console.error('File upload error:', error)
      return null
    }

    const { data: urlData } = getSupabaseAdmin().storage
      .from('registrations')
      .getPublicUrl(data.path)

    return urlData.publicUrl
  } catch (err) {
    console.error('File upload exception:', err)
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const timestamp = Date.now()
    const country = getText(formData, 'country')
    const uploadSessionPath = getText(formData, 'uploadSessionPath')
    const basePath = uploadSessionPath || `${timestamp}_${country.replace(/\s+/g, '-')}`

    const leaderPassportFile = getFile(formData, 'leaderPassport')
    const leaderPhotoFile = getFile(formData, 'leaderPhoto')

    let leaderPassportUrl = getText(formData, 'leaderPassportUrl') || null
    let leaderPhotoUrl = getText(formData, 'leaderPhotoUrl') || null

    if (!leaderPassportUrl && leaderPassportFile) {
      leaderPassportUrl = await uploadFile(
        leaderPassportFile,
        `${basePath}/leader/passport_${leaderPassportFile.name}`
      )
    }

    if (!leaderPhotoUrl && leaderPhotoFile) {
      leaderPhotoUrl = await uploadFile(
        leaderPhotoFile,
        `${basePath}/leader/photo_${leaderPhotoFile.name}`
      )
    }

    const numObservers = parseInt(getText(formData, 'numObservers')) || 0
    for (let i = 0; i < numObservers; i++) {
      const passportFile = getFile(formData, `observer_${i}_passportScan`)
      const photoFile = getFile(formData, `observer_${i}_photo`)
      const observerPassportUrl = getText(formData, `observer_${i}_passportScanUrl`)
      const observerPhotoUrl = getText(formData, `observer_${i}_photoUrl`)

      if (!observerPassportUrl && passportFile) {
        await uploadFile(
          passportFile,
          `${basePath}/observer-${i + 1}/passport_${passportFile.name}`
        )
      }
      if (!observerPhotoUrl && photoFile) {
        await uploadFile(
          photoFile,
          `${basePath}/observer-${i + 1}/photo_${photoFile.name}`
        )
      }
    }

    const numContestants = parseInt(getText(formData, 'numContestants')) || 0
    const contestants: ContestantData[] = []

    for (let i = 0; i < numContestants; i++) {
      const passportFile = getFile(formData, `contestant_${i}_passportScan`)
      const photoFile = getFile(formData, `contestant_${i}_photo`)
      const consentFile = getFile(formData, `contestant_${i}_consentForm`)

      let passportUrl = getText(formData, `contestant_${i}_passportScanUrl`) || null
      let photoUrl = getText(formData, `contestant_${i}_photoUrl`) || null
      let consentUrl = getText(formData, `contestant_${i}_consentFormUrl`) || null

      if (!passportUrl && passportFile) {
        passportUrl = await uploadFile(
          passportFile,
          `${basePath}/contestant-${i + 1}/passport_${passportFile.name}`
        )
      }
      if (!photoUrl && photoFile) {
        photoUrl = await uploadFile(
          photoFile,
          `${basePath}/contestant-${i + 1}/photo_${photoFile.name}`
        )
      }
      if (!consentUrl && consentFile) {
        consentUrl = await uploadFile(
          consentFile,
          `${basePath}/contestant-${i + 1}/consent_${consentFile.name}`
        )
      }

      contestants.push({
        fullName: getText(formData, `contestant_${i}_fullName`),
        dateOfBirth: getText(formData, `contestant_${i}_dateOfBirth`),
        gender: getText(formData, `contestant_${i}_gender`),
        passportNumber: getText(formData, `contestant_${i}_passportNumber`),
        passportExpiryDate: getText(formData, `contestant_${i}_passportExpiryDate`),
        tshirtSize: getText(formData, `contestant_${i}_tshirtSize`),
        specialRequirements: getText(formData, `contestant_${i}_specialRequirements`),
        passportScanUrl: passportUrl,
        photoUrl,
        consentFormUrl: consentUrl,
      })
    }

    const registrationRow = {
      country,
      delegation_name: getText(formData, 'delegationName'),
      leader_name: getText(formData, 'leaderName'),
      leader_email: getText(formData, 'leaderEmail'),
      leader_phone_code: getText(formData, 'leaderPhoneCode'),
      leader_phone: getText(formData, 'leaderPhone'),
      leader_passport_url: leaderPassportUrl,
      leader_photo_url: leaderPhotoUrl,
      accompanying_persons: numObservers,
      num_contestants: numContestants,
    }

    const { data: inserted, error: regError } = await getSupabaseAdmin()
      .from('registrations')
      .insert(registrationRow)
      .select('id')
      .single()

    if (regError) {
      console.error('Registration insert error:', regError)
      return NextResponse.json(
        { success: false, error: regError.message },
        { status: 500 }
      )
    }

    if (contestants.length > 0) {
      const contestantRows = contestants.map(c => ({
        registration_id: inserted.id,
        full_name: c.fullName,
        date_of_birth: c.dateOfBirth,
        gender: c.gender,
        passport_number: c.passportNumber,
        passport_expiry_date: c.passportExpiryDate,
        tshirt_size: c.tshirtSize,
        special_requirements: c.specialRequirements,
        passport_scan_url: c.passportScanUrl,
        photo_url: c.photoUrl,
        consent_form_url: c.consentFormUrl,
      }))

      const { error: contestantError } = await getSupabaseAdmin()
        .from('contestants')
        .insert(contestantRows)

      if (contestantError) {
        console.error('Contestants insert error:', contestantError)
        return NextResponse.json(
          { success: false, error: contestantError.message },
          { status: 500 }
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Registration submission error:', err)
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
