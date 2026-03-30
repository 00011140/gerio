import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-server'

function getText(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

function safeFileName(rawName: string): string {
  return rawName.replace(/[^\w.\-]/g, '_')
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const fileEntry = formData.get('file')

    if (!(fileEntry instanceof File) || fileEntry.size === 0) {
      return NextResponse.json(
        { success: false, error: 'File is required.' },
        { status: 400 }
      )
    }

    const uploadPath = getText(formData, 'uploadPath')
    if (!uploadPath) {
      return NextResponse.json(
        { success: false, error: 'Upload path is required.' },
        { status: 400 }
      )
    }

    const content = Buffer.from(await fileEntry.arrayBuffer())
    const storagePath = `${uploadPath}/${safeFileName(fileEntry.name)}`

    const { data, error } = await getSupabaseAdmin().storage
      .from('registrations')
      .upload(storagePath, content, {
        contentType: fileEntry.type,
        upsert: true,
      })

    if (error) {
      console.error('Upload endpoint storage error:', error)
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    const { data: publicUrlData } = getSupabaseAdmin().storage
      .from('registrations')
      .getPublicUrl(data.path)

    return NextResponse.json({
      success: true,
      publicUrl: publicUrlData.publicUrl,
    })
  } catch (err) {
    console.error('Upload endpoint error:', err)
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
