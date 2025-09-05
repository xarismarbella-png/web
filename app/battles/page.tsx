'use client'
import { useState } from 'react'
type Game='snake'|'flappy'|'blockdrop'|'arcadepac'|'bricksmash'
export default function Battles(){
  const [game,setGame]=useState<Game>('snake')
  const [entry,setEntry]=useState(50)
  const [priv,setPriv]=useState(false)
  return <div className="grid">
    <div className="card">
      <h1>Create a Battle</h1>
      <div className="row">
        <label>Game:&nbsp;
          <select value={game} onChange={e=>setGame(e.target.value as Game)}>
            <option value="snake">SnakeRush</option>
            <option value="flappy">FlappyDoge</option>
            <option value="blockdrop">BlockDrop</option>
            <option value="arcadepac">Arcade‑Pac</option>
            <option value="bricksmash">BrickSmash</option>
          </select>
        </label>
        <label>Entry ($MAME):&nbsp;
          <input type="number" min={1} value={entry} onChange={e=>setEntry(parseInt(e.target.value||'0'))}/>
        </label>
        <label><input type="checkbox" checked={priv} onChange={e=>setPriv(e.target.checked)}/> Private</label>
      </div>
      <button className="btn" style={{marginTop:12}}>Create Room (mock)</button>
      <p><small>On launch: escrows entry on Solana and returns a room code.</small></p>
    </div>
    <div className="card">
      <h2>Open Rooms (mock)</h2>
      <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))'}}>
        {['RX3F9A','BTT117','TKO900'].map((id,i)=>(
          <div key={id} className="card" style={{padding:12}}>
            <div><small>#{id}</small></div>
            <div>Entry: {[25,50,100][i]} $MAME</div>
            <div><small>{['snake','flappy','arcadepac'][i]}</small></div>
            <a className="btn" href="#">Join</a>
          </div>
        ))}
      </div>
    </div>
  </div>
}
