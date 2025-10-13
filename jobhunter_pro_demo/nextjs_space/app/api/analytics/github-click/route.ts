
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    // Track GitHub click
    await prisma.analytics.create({
      data: {
        event: 'github_click',
        metadata: {
          timestamp: new Date().toISOString(),
        },
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('GitHub click tracking error:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
