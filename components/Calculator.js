'use client';
import { useState } from 'react';
const f=v=>'₹'+Math.round(v).toLocaleString('en-IN');
export default function Calculator(){
 const [p,setP]=useState(4811000),[a,setA]=useState(566),[r,setR]=useState(''),[g,setG]=useState(''),[y,setY]=useState(5);
 const n=v=>parseFloat(v)||0, rent=n(r)*n(a)*12, yld=n(p)?rent/n(p)*100:0, fut=n(p)*Math.pow(1+n(g)/100,n(y));
 const I=(l,v,s,h)=><label>{l}<input type="number" min="0" step="any" value={v} onChange={e=>s(e.target.value)}/>{h&&<small style={{fontWeight:400,color:'var(--mu)'}}>{h}</small>}</label>;
 return(<div className="grid" style={{alignItems:'start'}}><form onSubmit={e=>e.preventDefault()}>
 {I('Purchase price (₹)',p,setP,'Starting price on the current site: ₹48.11 Lakhs*')}{I('Area (sq ft)',a,setA,'Smallest unit on the current site: 566 sq ft')}
 {I('Expected monthly rent (₹ per sq ft)',r,setR,'Your own estimate. No rent data is published by the project.')}
 {I('Expected yearly price growth (%)',g,setG,'Your own assumption.')}{I('Holding period (years)',y,setY)}</form>
 <div className="card" aria-live="polite"><h3>Your estimate</h3>
 {n(r)>0?<><p className="res">Annual rent: {f(rent)}</p><p className="res">Gross rental yield: {yld.toFixed(2)}%</p></>:<p>Enter an expected rent to see yield.</p>}
 {n(g)>0&&<p className="res">Value after {y} yrs: {f(fut)}</p>}
 <p style={{fontSize:'.8rem'}}>Illustrative only. Uses your inputs, before tax, maintenance and vacancy. Not a promise of returns or financial advice.</p></div></div>);}
