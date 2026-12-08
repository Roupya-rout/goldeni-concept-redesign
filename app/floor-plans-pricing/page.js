import Link from 'next/link';
import { IMG } from '../../lib/data';
export const metadata={title:'Floor plans & pricing',description:'Golden I office unit from 566 sq ft, from ₹48.11 Lakhs*. Floor plan and pricing overview.'};
export default function P(){return(<section className="sec"><div className="wrap"><h1>Floor plans &amp; pricing</h1>
<p>Golden I offers lockable office spaces in Towers T1 and T2. The current site lists one unit.</p>
<div className="scroll"><table><caption style={{textAlign:'left',color:'var(--mu)',padding:'8px 0'}}>Prices are subject to change without notice. *Terms as on the current site.</caption>
<thead><tr><th>Unit type</th><th>Area</th><th>Starting price</th><th>Indicative rate</th></tr></thead><tbody>
<tr><td>Office space</td><td>566 sq ft*</td><td>₹48.11 Lakhs onwards*</td><td>≈ ₹8,500 / sq ft (derived: 48.11 Lakhs ÷ 566 sq ft)</td></tr>
<tr><td className="ph">[Other unit types – to be confirmed]</td><td className="ph">[Area – to be confirmed]</td><td className="ph">[Price – to be confirmed]</td><td className="ph">[–]</td></tr></tbody></table></div>
<h2 style={{marginTop:48}}>Office unit, 566 sq ft</h2>
<img className="fl" src={IMG.plan} alt="Floor plan of a 566 sq ft office unit at Golden I (image from the current site)" width="900" height="600"/>
<p>Floor plan shown for representation only.</p>
<h3>Why buyers compare</h3><ul className="l"><li>Ready to move with Occupancy Certificate received</li><li>GST free</li><li>Lockable office space in Towers T1 and T2</li></ul>
<p><Link className="btn p" href="/enquiry">Get the full price sheet</Link> <Link className="btn" href="/roi-calculator">Estimate rental yield</Link></p></div></section>);}
