import crypto from 'crypto'
import { NextResponse } from 'next/server'
export async function POST(){
  const key = process.env.SECRET_HMAC_KEY || 'dev-secret'
  const seed = crypto.randomBytes(8).toString('hex')
  const seedId = crypto.randomBytes(6).toString('hex')
  const issuedAt = Date.now()
  const payload = `${seedId}:${seed}:${issuedAt}`
  const signature = crypto.createHmac('sha256', key).update(payload).digest('base64url')
  return NextResponse.json({ seedId, seed, issuedAt, signature })
}
