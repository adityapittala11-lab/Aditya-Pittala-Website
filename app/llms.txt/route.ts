import { LLMS_SHORT } from '@/lib/ai-profile'
export const dynamic = 'force-static'
export function GET() { return new Response(LLMS_SHORT, { headers: { 'content-type': 'text/plain; charset=utf-8' } }) }
