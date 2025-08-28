import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'
import { CustomMiddleware } from './chain'
import { selectVariant } from '@/lib/abTesting'
import abTestingConfig from '@/abTesting.json'

export function withAbTestingMiddleware(middleware: CustomMiddleware) {
  return async (
    request: NextRequest,
    event: NextFetchEvent,
    response: NextResponse
  ) => {
    const { pathname, search } = request.nextUrl
    console.log('AB Testing Middleware', pathname)

    for (const test of abTestingConfig.tests) {
      if (pathname === test.slug) {
        console.log('Test Match', pathname)
        const cookieName = `ab_test_${test.testId}`
        const existingVariantId = request.cookies.get(cookieName)?.value

        let selectedVariant =
          test.variants.find((v) => v.variantId === existingVariantId) ?? null

        if (!selectedVariant) {
          selectedVariant = selectVariant(test.testId, abTestingConfig)
        }

        if (!selectedVariant) continue

        const newUrl = new URL(`${selectedVariant.slug}${search}`, request.url)

        console.log(`${selectedVariant.slug}${search}`, request.url)
        const response = NextResponse.rewrite(newUrl)

        // Set cookie if missing
        if (!existingVariantId) {
          response.cookies.set(cookieName, selectedVariant.variantId, {
            path: '/',
            httpOnly: true,
            maxAge: test.maxAge ?? 60 * 60 * 24 * 30, // fallback: 30 days
            sameSite: 'lax',
          })
        }

        return response
      }
    }

    return middleware(request, event, response)
  }
}
