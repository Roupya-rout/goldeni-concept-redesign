import Link from 'next/link';
import { CONNECT, IMG } from '../../lib/data';
export const metadata={title:'Location & connectivity',description:'Golden I is on a 135-metre-wide road in Greater Noida West, about 40 minutes from Jewar Airport, with metro connectivity to Delhi NCR.'};
export default function L(){return(<section className="sec"><div className="wrap"><h1>Location &amp; connectivity</h1>
<p>Golden I sits at Noida Extension (Greater Noida West) on a 135-metre-wide road, with connectivity to major cities by air, road, expressway and national highway.</p>
<div className="grid" style={{margin:'32px 0'}}>{CONNECT.map(([t,v,n])=><div className="card" key={t}><h3>{t}</h3><p className={v.startsWith('[')?'ph':'res'}>{v}</p><p>{n}</p></div>)}</div>
<img className="fl" src={IMG.map} alt="Location map of Golden I, Greater Noida West" width="1000" height="600"/>
<p>Travel times are as stated on the current site and may vary with traffic.</p>
<p><Link className="btn p" href="/enquiry">Get directions &amp; book a visit</Link></p></div></section>);}
