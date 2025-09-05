export default function Tournaments(){
  return <div className="grid">
    <div className="card">
      <h1>Tournaments</h1>
      <p>Daily (top 10%) & Weekly (bigger pools, NFT rewards). Max 50 players.</p>
    </div>
    <div className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))'}}>
      <div className="card"><h3>Daily</h3><ul><li>Snake — 25 $MAME — hourly</li><li>Flappy — 25 $MAME — hourly</li></ul></div>
      <div className="card"><h3>Weekly</h3><ul><li>Arcade‑Pac — 100 $MAME — Sat 20:00</li><li>BlockDrop — 100 $MAME — Sun 20:00</li></ul></div>
    </div>
  </div>
}
