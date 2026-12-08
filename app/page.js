import Link from 'next/link';
import { IMG, WA } from '../lib/data';
export default function Home(){return(<>
<section className="hero"><img src={IMG.hero} alt="Golden I office towers with glazed facade, Greater Noida West"/><div className="wrap">
<h1>Ready-to-move office space in Greater Noida West</h1>
<p style={{color:'var(--tx)',fontSize:'1.15rem'}}>Lockable offices in Towers T1 &amp; T2 on a 135-metre-wide road. Occupancy Certificate received. GST free.</p>
<p className="price">From ₹48.11 Lakhs*</p>
<p><Link className="btn p" href="/enquiry">Request a callback</Link> <a className="btn" href={WA}>WhatsApp us</a></p></div></section>
<section className="sec"><div className="wrap"><div className="facts">
<div><b>Office spaces</b><span>Lockable, Towers T1 &amp; T2</span></div><div><b>From 566 sq ft</b><span>Smallest unit listed</span></div>
<div><b>25 acres</b><span>Total site area</span></div><div><b>Ready to move</b><span>Occupancy Certificate received</span></div></div>
<h2>A commercial development for people who run businesses</h2>
<p>Golden I is a commercial development at Noida Extension, widely known as Greater Noida West. The campus is fully fenced, with high-speed elevators and a glazed facade, on a 135-metre-wide road. Direct metro connectivity links it to Delhi and the rest of NCR.</p>
<details><summary>Read more about the project</summary><p>Spread across 25 acres, the project offers spacious office spaces with modern amenities and infrastructure, positioned as a mixed-use destination to shop, work, live and be entertained.</p></details></div></section>
<section className="sec alt"><div className="wrap"><h2>Find what you need</h2><div className="grid">
{[['/floor-plans-pricing','Floor plans & pricing','Unit size, starting price and the floor plan.'],['/amenities-specifications','Amenities & specifications','Power backup, security, water, parking and finishes.'],['/location-connectivity','Location & connectivity','Metro, Jewar Airport and road links.'],['/roi-calculator','Rental yield calculator','Test your own rent and price assumptions.']].map(([h,t,d])=>
<Link key={h} href={h} className="card" style={{textDecoration:'none',color:'inherit'}}><h3>{t}</h3><p>{d}</p></Link>)}</div></div></section>
<section className="sec"><div className="wrap"><h2>Visit before you decide</h2><p>Book a site visit or ask for the full price sheet. We reply by call or WhatsApp.</p><Link className="btn p" href="/enquiry">Schedule a site visit</Link></div></section></>);}
