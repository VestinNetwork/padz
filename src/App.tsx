import { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BookOpen, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, Command, Compass, Copy, ExternalLink, Eye,
  Filter, Flame, Globe2, LayoutDashboard, LineChart, Menu, MoreHorizontal,
  Plus, Search, Settings2, ShieldAlert, SlidersHorizontal, Star, Wallet, X,
  Zap, SearchCheck, ChartNoAxesCombined
} from 'lucide-react'

type Page = 'Overview' | 'Discover' | 'Wallet Explorer' | 'Watchlist' | 'Alerts' | 'Research'
type Token = { name:string; symbol:string; chain:string; price:string; change:number; volume:string; liquidity:string; cap:string; age:string; score:string; color:string; initials:string }

const tokens:Token[] = [
  {name:'Solana',symbol:'SOL',chain:'SOLANA',price:'$184.26',change:5.82,volume:'$842.6M',liquidity:'$126.4M',cap:'$86.1B',age:'Established',score:'Low',color:'#8b6cff',initials:'S'},
  {name:'Bonk',symbol:'BONK',chain:'SOLANA',price:'$0.0000284',change:12.46,volume:'$92.8M',liquidity:'$18.2M',cap:'$1.94B',age:'2y 4m',score:'Medium',color:'#e6a34a',initials:'B'},
  {name:'Jupiter',symbol:'JUP',chain:'SOLANA',price:'$0.9142',change:-2.18,volume:'$31.7M',liquidity:'$8.6M',cap:'$1.21B',age:'1y 10m',score:'Low',color:'#9c83ff',initials:'J'},
  {name:'Render',symbol:'RENDER',chain:'SOLANA',price:'$7.842',change:3.74,volume:'$24.1M',liquidity:'$12.8M',cap:'$3.04B',age:'4y 2m',score:'Low',color:'#45b9a6',initials:'R'},
  {name:'WIF',symbol:'WIF',chain:'SOLANA',price:'$1.284',change:-6.32,volume:'$18.9M',liquidity:'$6.2M',cap:'$1.28B',age:'1y 8m',score:'High',color:'#d68dba',initials:'W'},
  {name:'Pyth Network',symbol:'PYTH',chain:'SOLANA',price:'$0.3621',change:1.26,volume:'$12.4M',liquidity:'$4.9M',cap:'$1.31B',age:'2y 1m',score:'Low',color:'#8b9cff',initials:'P'},
]

const navItems:{label:Page;icon:typeof LayoutDashboard;group:string}[] = [
  {label:'Overview',icon:LayoutDashboard,group:'WORKSPACE'},
  {label:'Discover',icon:Compass,group:'WORKSPACE'},
  {label:'Wallet Explorer',icon:Wallet,group:'INTELLIGENCE'},
  {label:'Watchlist',icon:Star,group:'INTELLIGENCE'},
  {label:'Alerts',icon:Bell,group:'INTELLIGENCE'},
  {label:'Research',icon:BookOpen,group:'INTELLIGENCE'},
]

function Logo(){return <div className="brand"><div className="brand-mark"><span/><span/><span/></div><span>PAD<span className="brand-light">ZERO</span></span></div>}
function Change({value}:{value:number}){return <span className={value>=0?'positive':'negative'}>{value>=0?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>} {Math.abs(value).toFixed(2)}%</span>}
function TokenAvatar({token}:{token:Token}){return <div className="token-avatar" style={{'--token-color':token.color} as React.CSSProperties}>{token.initials}</div>}
function Sparkline({down=false}:{down?:boolean}){const pts=down?'0,20 10,18 20,22 30,13 40,17 50,10 60,14 70,8 80,12 90,3':'0,19 10,22 20,15 30,18 40,10 50,14 60,7 70,12 80,4 90,1';return <svg className={down?'spark down':'spark'} viewBox="0 0 90 26" preserveAspectRatio="none"><polyline points={pts} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}

export default function App(){
  const [page,setPage]=useState<Page>('Overview')
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('All chains')
  const [selected,setSelected]=useState<Token>(tokens[0])
  const [mobileOpen,setMobileOpen]=useState(false)
  const [saved,setSaved]=useState<string[]>(['SOL','BONK'])
  const [alertOn,setAlertOn]=useState(true)
  const [period,setPeriod]=useState('24H')
  const [toast,setToast]=useState('')
  const filtered=useMemo(()=>tokens.filter(t=>(filter==='All chains'||t.chain===filter.toUpperCase()) && (t.name+' '+t.symbol).toLowerCase().includes(query.toLowerCase())),[filter,query])
  const notify=(message:string)=>{setToast(message);window.setTimeout(()=>setToast(''),2200)}
  const openToken=(t:Token)=>{setSelected(t);setPage('Discover');setMobileOpen(false)}
  const toggleSaved=(symbol:string)=>setSaved(s=>s.includes(symbol)?s.filter(x=>x!==symbol):[...s,symbol])
  const title=page==='Overview'?'Market overview':page==='Discover'?'Discover assets':page
  const groups=['WORKSPACE','INTELLIGENCE']

  return <div className="app-shell">
    <aside className={mobileOpen?'sidebar mobile-visible':'sidebar'}>
      <div className="sidebar-top"><Logo/><button className="icon-btn mobile-close" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <button className="workspace-switch"><div className="workspace-icon">P</div><span><b>PADZERO</b><small>Personal workspace</small></span><ChevronDown size={15}/></button>
      {groups.map(group=><div className="nav-group" key={group}><div className="nav-label">{group}</div>{navItems.filter(n=>n.group===group).map(item=>{const Icon=item.icon;return <button key={item.label} className={page===item.label?'nav-item active':'nav-item'} onClick={()=>{setPage(item.label);setMobileOpen(false)}}><Icon size={17}/><span>{item.label}</span>{item.label==='Alerts'&&<i className="nav-count">3</i>}</button>})}</div>)}
      <div className="sidebar-bottom">
        <div className="network-status"><span className="status-dot"/> Demo environment <span className="status-tag">TEST DATA</span></div>
        <button className="nav-item" onClick={()=>notify('Settings are coming in the next build')}><Settings2 size={17}/>Settings</button>
        <button className="nav-item" onClick={()=>notify('Help center is not connected yet')}><CircleHelp size={17}/>Help center</button>
        <div className="profile"><div className="profile-avatar">G</div><div><b>Guest account</b><small>Read-only access</small></div><MoreHorizontal size={17}/></div>
      </div>
    </aside>
    {mobileOpen&&<button className="scrim" aria-label="Close menu" onClick={()=>setMobileOpen(false)}/>}
    <main className="main">
      <header className="topbar">
        <div className="top-left"><button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)}><Menu size={19}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{page}</b></div></div>
        <div className="top-actions"><div className="global-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tokens, wallets..." /><kbd>⌘ K</kbd></div><button className="icon-btn notification-btn" onClick={()=>setPage('Alerts')}><Bell size={17}/><i/></button><div className="top-avatar">G</div></div>
      </header>
      <div className="page-content">
        <div className="page-heading"><div><div className="eyebrow"><span className="live-pulse"/> ON-CHAIN INTELLIGENCE <span className="eyebrow-sep">/</span> {page.toUpperCase()}</div><h1>{title}<span className="demo-pill">DEMO DATA</span></h1><p>{page==='Overview'?'A clearer view of what is happening across on-chain markets.':'Explore public blockchain data with transparent sources and clear context.'}</p></div><div className="heading-actions"><button className="button secondary" onClick={()=>notify('Data source settings are not connected')}><SlidersHorizontal size={15}/> Customize</button><button className="button primary" onClick={()=>setPage('Discover')}><Search size={15}/> Explore assets</button></div></div>

        {page==='Overview'&&<Overview onOpen={openToken} onNavigate={setPage} saved={saved}/>}
        {page==='Discover'&&<Discover filtered={filtered} filter={filter} setFilter={setFilter} onOpen={openToken} saved={saved} toggleSaved={toggleSaved} selected={selected} period={period} setPeriod={setPeriod}/>}
        {page==='Wallet Explorer'&&<WalletPage notify={notify}/>}
        {page==='Watchlist'&&<Watchlist saved={saved} toggleSaved={toggleSaved} onOpen={openToken}/>}
        {page==='Alerts'&&<Alerts alertOn={alertOn} setAlertOn={setAlertOn} notify={notify}/>}
        {page==='Research'&&<Research notify={notify}/>}
        <footer className="footer"><span>PADZERO <b>v0.1.0</b></span><span><i className="status-dot"/> Demo data · Not connected to live providers</span><span>Built for clarity, not certainty.</span></footer>
      </div>
    </main>
    {toast&&<div className="toast"><span className="status-dot"/>{toast}</div>}
  </div>
}

function Overview({onOpen,onNavigate,saved}:{onOpen:(t:Token)=>void;onNavigate:(p:Page)=>void;saved:string[]}){
  return <><div className="stats-grid">
    <Stat label="TOTAL MARKET CAP" value="$2.48T" change="+2.84%" up/><Stat label="24H TRADING VOLUME" value="$84.62B" change="+8.12%" up/><Stat label="TRACKED ASSETS" value="12,840" change="+124 today" up/><Stat label="WATCHLIST ASSETS" value={String(saved.length).padStart(2,'0')} change="Your workspace" />
  </div>
  <div className="content-grid overview-grid">
    <section className="panel market-panel"><div className="panel-head"><div><div className="panel-kicker">MARKET PULSE</div><h2>Market activity</h2></div><button className="text-button" onClick={()=>onNavigate('Discover')}>View markets <ChevronRight size={14}/></button></div>
      <div className="market-summary"><div><span className="muted-label">TOTAL MARKET CAP</span><div className="big-number">$2.48T <Change value={2.84}/></div></div><div className="period-tabs"><button className="selected">24H</button><button>7D</button><button>30D</button></div></div>
      <div className="chart-area"><div className="chart-y"><span>$2.55T</span><span>$2.50T</span><span>$2.45T</span><span>$2.40T</span></div><svg viewBox="0 0 700 190" preserveAspectRatio="none" className="market-chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#a78bfa" stopOpacity=".25"/><stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/></linearGradient></defs><path d="M0 150 C35 143 40 130 70 137 S112 110 140 122 S180 95 210 108 S250 80 280 91 S320 65 350 82 S390 54 420 70 S460 62 490 48 S530 58 560 38 S610 50 640 24 S675 34 700 12 L700 190 L0 190Z" fill="url(#chartFill)"/><path d="M0 150 C35 143 40 130 70 137 S112 110 140 122 S180 95 210 108 S250 80 280 91 S320 65 350 82 S390 54 420 70 S460 62 490 48 S530 58 560 38 S610 50 640 24 S675 34 700 12" fill="none" stroke="#a78bfa" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg></div>
      <div className="chart-x"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>NOW</span></div>
    </section>
    <section className="panel movers-panel"><div className="panel-head"><div><div className="panel-kicker">WHAT'S MOVING</div><h2>Top movers</h2></div><button className="icon-btn"><MoreHorizontal size={18}/></button></div>{tokens.slice(1,5).map((t,i)=><button className="mover-row" key={t.symbol} onClick={()=>onOpen(t)}><TokenAvatar token={t}/><span className="mover-name"><b>{t.name}</b><small>{t.symbol}</small></span><Sparkline down={t.change<0}/><Change value={t.change}/></button>)}</section>
  </div>
  <section className="panel table-panel"><div className="panel-head"><div><div className="panel-kicker">MARKET SCANNER</div><h2>Trending assets</h2></div><button className="text-button" onClick={()=>onNavigate('Discover')}>Open discovery <ChevronRight size={14}/></button></div><TokenTable items={tokens.slice(0,5)} onOpen={onOpen}/></section>
  <div className="bottom-grid"><div className="panel insight-card"><div className="insight-icon"><ShieldAlert size={19}/></div><div><div className="panel-kicker">RISK TRANSPARENCY</div><h3>Context before conviction.</h3><p>Risk indicators should show their evidence, source and limitations — never a promise of safety.</p><button className="text-button" onClick={()=>onNavigate('Research')}>Explore methodology <ChevronRight size={14}/></button></div></div><div className="panel chain-card"><div className="panel-head"><div><div className="panel-kicker">NETWORK COVERAGE</div><h2>Supported networks</h2></div><Globe2 size={17}/></div><div className="chain-line"><span className="chain-logo sol">◎</span><b>Solana</b><span className="chain-state">Planned</span></div><div className="chain-line"><span className="chain-logo eth">◆</span><b>Ethereum</b><span className="chain-state">Planned</span></div></div></div>
  </>
}
function Stat({label,value,change,up=false}:{label:string;value:string;change:string;up?:boolean}){return <div className="panel stat-card"><div className="stat-top"><span>{label}</span><MoreHorizontal size={16}/></div><div className="stat-value">{value}</div><div className={up?'stat-change positive':'stat-change'}>{up&&<ArrowUpRight size={13}/>} {change}</div></div>}
function TokenTable({items,onOpen}:{items:Token[];onOpen:(t:Token)=>void}){return <div className="table-wrap"><table><thead><tr><th>ASSET</th><th>PRICE</th><th>24H CHANGE</th><th>24H VOLUME</th><th>LIQUIDITY</th><th>MARKET CAP</th><th>7D TREND</th><th/></tr></thead><tbody>{items.map(t=><tr key={t.symbol} onClick={()=>onOpen(t)}><td><div className="asset-cell"><TokenAvatar token={t}/><span><b>{t.name}</b><small>{t.symbol} · {t.chain}</small></span></div></td><td className="mono">{t.price}</td><td><Change value={t.change}/></td><td className="mono">{t.volume}</td><td className="mono">{t.liquidity}</td><td className="mono">{t.cap}</td><td><Sparkline down={t.change<0}/></td><td><MoreHorizontal size={16}/></td></tr>)}</tbody></table></div>}
function Discover({filtered,filter,setFilter,onOpen,saved,toggleSaved,selected,period,setPeriod}:{filtered:Token[];filter:string;setFilter:(v:string)=>void;onOpen:(t:Token)=>void;saved:string[];toggleSaved:(s:string)=>void;selected:Token;period:string;setPeriod:(s:string)=>void}){
 return <><div className="filter-row"><div className="filter-left"><button className="filter-select" onClick={()=>setFilter(filter==='All chains'?'Solana':'All chains')}><Globe2 size={15}/>{filter}<ChevronDown size={14}/></button><button className="filter-select"><Filter size={15}/>All categories<ChevronDown size={14}/></button><button className="filter-select"><SlidersHorizontal size={15}/>Filters</button></div><span className="results-count">{filtered.length} assets found <span className="demo-dot"/></span></div>
 <div className="content-grid discover-grid"><section className="panel discover-table"><div className="panel-head"><div><div className="panel-kicker">ASSET SCANNER</div><h2>Trending assets</h2></div><div className="period-tabs">{['1H','24H','7D'].map(p=><button key={p} className={period===p?'selected':''} onClick={()=>setPeriod(p)}>{p}</button>)}</div></div><TokenTable items={filtered} onOpen={onOpen}/></section>
 <section className="panel detail-panel"><div className="panel-head"><div><div className="panel-kicker">ASSET SNAPSHOT</div><h2>Selected asset</h2></div><button className="icon-btn"><ExternalLink size={16}/></button></div><div className="detail-identity"><TokenAvatar token={selected}/><div><h3>{selected.name}</h3><span>{selected.symbol} · {selected.chain}</span></div></div><div className="detail-price">{selected.price}<Change value={selected.change}/></div><div className="detail-chart"><Sparkline/></div><div className="detail-metrics"><Metric label="Market cap" value={selected.cap}/><Metric label="Liquidity" value={selected.liquidity}/><Metric label="24h volume" value={selected.volume}/><Metric label="Asset age" value={selected.age}/></div><div className="risk-row"><span><ShieldAlert size={15}/> Risk indicator</span><b className={'risk-'+selected.score.toLowerCase()}>{selected.score}</b></div><p className="risk-note">Illustrative classification only. Methodology and live evidence are not connected in this demo.</p><button className="button secondary full" onClick={()=>toggleSaved(selected.symbol)}><Star size={15} fill={saved.includes(selected.symbol)?'currentColor':'none'}/>{saved.includes(selected.symbol)?'Remove from watchlist':'Add to watchlist'}</button></section></div></>
}
function Metric({label,value}:{label:string;value:string}){return <div><span>{label}</span><b>{value}</b></div>}
function WalletPage({notify}:{notify:(s:string)=>void}){const [address,setAddress]=useState('');return <div className="wallet-layout"><section className="panel wallet-search"><div className="panel-kicker">PUBLIC ADDRESS LOOKUP</div><h2>Explore wallet activity</h2><p>Inspect public on-chain activity without connecting a wallet or authorizing transactions.</p><div className="address-input"><Wallet size={17}/><input value={address} onChange={e=>setAddress(e.target.value)} placeholder="Enter a public wallet address"/><button className="button primary" onClick={()=>notify(address.length>12?'Demo mode: wallet provider is not connected':'Enter a valid public address')}>Analyze address <ChevronRight size={15}/></button></div><div className="helper-text"><ShieldAlert size={14}/> Never enter a seed phrase or private key. PADZERO does not need them.</div></section><div className="wallet-cards"><Stat label="TRACKED WALLETS" value="—" change="Provider not connected"/><Stat label="OBSERVED ACTIVITY" value="—" change="No live data"/><Stat label="LABEL CONFIDENCE" value="—" change="No analysis available"/></div><section className="panel empty-state"><div className="empty-icon"><Wallet size={23}/></div><h3>Wallet data will appear here</h3><p>Connect a read-only blockchain data provider to enable address history, holdings and evidence-backed labels.</p></section></div>}
function Watchlist({saved,toggleSaved,onOpen}:{saved:string[];toggleSaved:(s:string)=>void;onOpen:(t:Token)=>void}){const items=tokens.filter(t=>saved.includes(t.symbol));return <section className="panel table-panel"><div className="panel-head"><div><div className="panel-kicker">YOUR TRACKED ASSETS</div><h2>Watchlist <span className="count-badge">{items.length}</span></h2></div><span className="muted-label">Saved in this browser session</span></div>{items.length?<TokenTable items={items} onOpen={onOpen}/>:<div className="empty-state"><div className="empty-icon"><Star size={23}/></div><h3>Your watchlist is empty</h3><p>Save assets from Discover to keep them close.</p></div>}</section>}
function Alerts({alertOn,setAlertOn,notify}:{alertOn:boolean;setAlertOn:(v:boolean)=>void;notify:(s:string)=>void}){return <div className="alerts-layout"><section className="panel alert-summary"><div className="panel-head"><div><div className="panel-kicker">MONITORING</div><h2>Alert preferences</h2></div><Bell size={18}/></div><div className="setting-row"><div><b>Market movement alerts</b><p>Demo preference toggle. No notifications are sent.</p></div><button className={alertOn?'toggle on':'toggle'} onClick={()=>setAlertOn(!alertOn)}><span/></button></div><div className="setting-row"><div><b>Liquidity change alerts</b><p>Notify when monitored liquidity changes.</p></div><button className="toggle" onClick={()=>notify('Alert rules are not connected yet')}><span/></button></div><button className="button primary" onClick={()=>notify('Alert creation will be enabled after backend integration')}><Plus size={15}/> Create alert rule</button></section><section className="panel empty-state"><div className="empty-icon"><Bell size={22}/></div><h3>No alert history</h3><p>Alert delivery and history will be available after a notification service is configured.</p></section></div>}
function Research({notify}:{notify:(s:string)=>void}){return <div className="research-grid"><section className="panel research-feature"><div className="research-art"><div className="orb orb-one"/><div className="orb orb-two"/><ChartNoAxesCombined size={48}/></div><div className="panel-kicker">PADZERO RESEARCH</div><h2>Evidence over noise.</h2><p>Research summaries will connect market observations, wallet activity and risk signals to traceable source records.</p><button className="button primary" onClick={()=>notify('Research generation is not connected to a data provider')}>Explore research <ChevronRight size={15}/></button></section><section className="panel methodology"><div className="panel-kicker">METHODOLOGY</div><h2>How PADZERO evaluates evidence</h2>{[['01','Source provenance','Every observation should identify its source and timestamp.'],['02','Transparent calculations','Metrics should expose units, formulas and methodology versions.'],['03','Uncertainty disclosure','Heuristics must show confidence and known limitations.'],['04','Reproducible findings','Reports should link back to the records used to create them.']].map(x=><div className="method-row" key={x[0]}><span>{x[0]}</span><div><b>{x[1]}</b><p>{x[2]}</p></div></div>)}</section></div>}
