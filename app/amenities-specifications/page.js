import Link from 'next/link';
import { AMENITIES, SPECS, IMG } from '../../lib/data';
export const metadata={title:'Amenities & specifications',description:'Golden I amenities and specifications: 100% DG power backup, 24x7 operations, CCTV, fire fighting, parking, Italian marble common areas.'};
export default function A(){return(<><section className="sec"><div className="wrap"><h1>Amenities &amp; specifications</h1>
<div className="grid">{AMENITIES.map(a=><div className="card" key={a.t}><img className="i" src={a.src} alt="" width="44" height="44"/><h3>{a.t}</h3></div>)}</div></div></section>
<section className="sec alt"><div className="wrap"><h2>Specifications</h2><div className="grid">
{Object.entries(SPECS).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><ul className="l">{v.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>
<p style={{marginTop:24}}>Images are for representation only.</p><img className="fl" src={IMG.b2} alt="Golden I campus visual" style={{marginTop:16}}/>
<p><Link className="btn p" href="/enquiry">Ask about specifications</Link></p></div></section></>);}
