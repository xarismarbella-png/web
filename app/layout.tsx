import './globals.css'
import dynamic from 'next/dynamic'
const PhantomConnect = dynamic(() => import('../components/PhantomConnect'), { ssr: false })

export const metadata = { title: 'mame.gg', description: 'Retro arcade hub powered by $MAME' }

export default function RootLayout({ children }:{children:React.ReactNode}){
  return <html lang="en"><body>
    <header className="header">
      <div className="container row">
        <div style={{fontWeight:700,fontSize:18}}>mame.gg</div>
        <nav className="row" style={{marginLeft:'auto'}}>
          <a className="link" href="/">Home</a>
          <a className="link" href="/arcade">Arcade</a>
          <a className="link" href="/battles">Battles</a>
          <a className="link" href="/tournaments">Tournaments</a>
          <a className="link" href="/leaderboards">Leaderboards</a>
        </nav>
        <div className="row"><PhantomConnect/></div>
      </div>
    </header>
    <main className="container">{children}</main>
  </body></html>
}
