import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const session = request.cookies.get('session')?.value

    if (!session && request.nextUrl.pathname.startsWith('/dashboard')) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if (session) {
        try {
            const user = JSON.parse(session)
            const role = user.role.toLowerCase()

            // Role based protection
            if (request.nextUrl.pathname.startsWith('/dashboard/admin') && role !== 'admin') {
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url))
            }
            if (request.nextUrl.pathname.startsWith('/dashboard/teacher') && role !== 'teacher') {
                // Allow admin to view teacher dashboard? Maybe not. Strict for now.
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url))
            }
            if (request.nextUrl.pathname.startsWith('/dashboard/student') && role !== 'student') {
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url))
            }

            // Redirect /dashboard to specific dashboard
            if (request.nextUrl.pathname === '/dashboard') {
                return NextResponse.redirect(new URL('/dashboard/' + role, request.url))
            }
        } catch (e) {
            // Invalid session cookie
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*'],
}
