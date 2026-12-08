import Link from 'next/link';
import { IMG, NAV, PHONE } from '../lib/data';
export default function Header(){return(<header className="hd"><div className="wrap">
<Link href="/" className="logo" aria-label="Golden I home"><img src={IMG.logo} alt="Golden I logo" height="46"/></Link>
<nav className="nav" aria-label="Main">{NAV.map(([h,t])=><Link key={h} href={h}>{t}</Link>)}<a href={`tel:+91${PHONE}`}>+91 {PHONE}</a></nav>
<Link className="btn p" href="/enquiry">Request a callback</Link></div></header>);}
