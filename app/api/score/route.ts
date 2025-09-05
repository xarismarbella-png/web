import crypto from 'crypto'
import { NextResponse } from 'next/server'
export async function POST(req: Request){
  const key = process.env.SECRET_HMAC_KEY || 'dev-secret'
  const { seedId, seed, issuedAt, signature, score } = await req.json().catch(()=>({}))
  if(!seedId||!seed||!issuedAt||!signature) return NextResponse.json({ ok:false, error:'missing_fields' }, { status:400 })
  const payload = `${seedId}:${seed}:${issuedAt}`
  const expected = crypto.createHmac('sha256', key).update(payload).digest('base64url')
  if(expected!==signature) return NextResponse.json({ ok:false, error:'bad_signature' }, { status:401 })
  if(typeof score!=='number' || score<0 || score>1000000) return NextResponse.json({ ok:false, error:'invalid_score' }, { status:400 })
  return NextResponse.json({ ok:true, accepted:true })
}
