import {i18nConfig} from '../i18nConfig';
import {NextRequest, NextResponse} from "next/server";

export function middleware(request: NextRequest) {
    const pathLng = i18nConfig.locales.find((l) => request.nextUrl.pathname.startsWith(`/${l}`));

    if (pathLng) {
        return NextResponse.next();
    }

    const currentLng = request.cookies.get("NEXT_LOCALE")?.value || i18nConfig.defaultLocale

    const nextUrl = `/${currentLng}${request.nextUrl.pathname}${request.nextUrl.search}`;
    const response = NextResponse.redirect(new URL(nextUrl, request.url));
    return response
}

// applies this middleware only to files in the app directory
export const config = {
    matcher: '/((?!api|static|.*\\..*|_next).*)'
};
