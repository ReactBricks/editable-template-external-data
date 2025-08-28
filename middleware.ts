import { chain } from '@/middlewares/chain'
import { withI18nMiddleware } from '@/middlewares/i18nMiddleware'
import { withAbTestingMiddleware } from '@/middlewares/abTestingMiddleware'

export default chain([withAbTestingMiddleware, withI18nMiddleware])

export const config = {
  // Matcher ignoring `/_next/` and `/api/`
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|admin|logo.svg|bricks-preview-images|preview).*)',
  ],
}
