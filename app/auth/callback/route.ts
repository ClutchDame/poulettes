import { createClient } from '@/lib/supabase'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')

  if (code) {
    const cookieStore = await cookies()
    const supabase = createClient()
    await supabase.auth.exchangeCodeForSession(code)
  }

  // Redirige vers le dashboard après authentification
  return NextResponse.redirect(new URL('/', request.url))
}