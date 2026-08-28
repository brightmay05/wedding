import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { weddingRsvps } from '@/lib/db/schema'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (!body?.guestId || !body?.householdId || !body?.responses) {
      return NextResponse.json({ error: 'Missing RSVP details' }, { status: 400 })
    }
    await db.insert(weddingRsvps).values({
      guestId: body.guestId,
      householdId: body.householdId,
      responses: body.responses,
      dietaryRestrictions: typeof body.dietaryRestrictions === 'string' ? body.dietaryRestrictions.slice(0, 1000) : null,
      songRequest: typeof body.songRequest === 'string' ? body.songRequest.slice(0, 500) : null,
    })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Unable to save RSVP' }, { status: 500 })
  }
}
