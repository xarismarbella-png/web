export default function Home(){
  return <div className="grid">
    <section className="card">
      <h1 style={{fontSize:28,fontWeight:700}}>mame.gg — Play. Stake. Win.</h1>
      <p>1v1 battles, daily/weekly tournaments, clans & $MAME rewards on Solana.</p>
      <div className="row" style={{marginTop:12}}>
        <a className="btn" href="/arcade">Play Demo</a>
        <a className="btn" href="/battles">Create Battle</a>
      </div>
    </section>
    <section className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))'}}>
      <div className="card"><h3>1v1 Battles</h3><p>Stake $MAME vs another player. Winner takes all. 1% fee.</p></div>
      <div className="card"><h3>Daily/Weekly</h3><p>Up to 50 players. Daily top 10% win. Bigger weekly pools.</p></div>
      <div className="card"><h3>Clans & Tiers</h3><p>Bronze → Challenger ladder with ELO & seasonal resets.</p></div>
    </section>
  </div>
}
