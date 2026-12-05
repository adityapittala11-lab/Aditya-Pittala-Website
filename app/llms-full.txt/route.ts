import { LLMS_FULL } from '@/lib/ai-profile'
export const dynamic = 'force-static'
export function GET() { return new Response(LLMS_FULL, { headers: { 'content-type': 'text/plain; charset=utf-8' } }) }
