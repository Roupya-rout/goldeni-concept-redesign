'use client';
import { useState } from 'react';
import { PHONE } from '../lib/data';
export default function EnquiryForm(){
 const [sent,setSent]=useState(false);
 function go(e){e.preventDefault();const d=new FormData(e.target);
  const t=`Hi! I'm ${d.get('name')} (${d.get('phone')}). Interested in Golden I: ${d.get('topic')}. Please share details.`;
  window.open(`https://api.whatsapp.com/send?phone=+91${PHONE}&text=${encodeURIComponent(t)}`,'_blank','noopener');setSent(true);}
 return(<form onSubmit={go}>
 <label>Full name<input name="name" required autoComplete="name"/></label>
 <label>Mobile number<input name="phone" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" autoComplete="tel-national"/></label>
 <label>I want to<select name="topic"><option>Book a site visit</option><option>Get floor plans and pricing</option><option>Understand rental returns</option><option>Request a callback</option></select></label>
 <label style={{display:'flex',gap:10,fontWeight:400}}><input type="checkbox" required style={{width:20}}/>I agree to be contacted about Golden I.</label>
 <button className="btn p" type="submit">Send enquiry on WhatsApp</button>
 {sent&&<p role="status">WhatsApp opened with your details. Prefer a call? Dial +91 {PHONE}.</p>}
 <p style={{fontSize:'.8rem'}}>No data is stored on this concept site. Your message opens in WhatsApp for you to send.</p></form>);}
