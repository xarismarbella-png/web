'use client'
import { useEffect, useState } from 'react'
declare global { interface Window { solana?: any } }
export default function PhantomConnect(){
  const [connected,setConnected]=useState(false)
  const [pubkey,setPubkey]=useState('')
  useEffect(()=>{
    const p=window.solana
    if(p?.isPhantom){
      p.on('connect',(pk:any)=>{ setConnected(true); setPubkey(pk?.toString?.()||pk?.publicKey?.toString?.()||'') })
      p.on('disconnect',()=>{ setConnected(false); setPubkey('') })
    }
  },[])
  async function connect(){
    const p=window.solana
    if(!p?.isPhantom){ window.open('https://phantom.app','_blank'); return }
    try{ const res=await p.connect(); setConnected(true); setPubkey(res?.publicKey?.toString?.()||'') }catch{}
  }
  async function disconnect(){ try{ await window.solana?.disconnect?.(); setConnected(false); setPubkey('') }catch{} }
  const short=pubkey?pubkey.slice(0,4)+'…'+pubkey.slice(-4):''
  return connected? <button className="btn" onClick={disconnect} title={pubkey}>Disconnect {short}</button> : <button className="btn" onClick={connect}>Connect Phantom</button>
}
