import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  // Cache HTML for 7 days
  if (request.nextUrl.pathname === '/') {
    response.headers.set('Cache-Control', 'public, max-age=604800')
  }
  
  // Cache static assets for 1 year
  if (
    request.nextUrl.pathname.includes('.js') ||
    request.nextUrl.pathname.includes('.css') ||
    request.nextUrl.pathname.includes('.png') ||
    request.nextUrl.pathname.includes('.jpg')
  ) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
  }
  
  return response
}

export const config = {
  matcher: '/:path*'
}