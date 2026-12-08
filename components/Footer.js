import { RERA, DISCLAIMER, WA, PHONE } from '../lib/data';
export default function Footer(){return(<><footer className="ft"><div className="wrap">
<p><b>Project RERA No: {RERA}</b></p><p>Disclaimer: {DISCLAIMER}</p>
<p><a href="https://www.goldeni.co.in/privacy-policy.html">Disclaimer &amp; Privacy Policy</a></p>
<p className="note">Concept redesign by Roupya Ramani Rout for Garage Collective assessment. Not the official website.</p></div></footer>
<div className="cta"><a className="btn" href={`tel:+91${PHONE}`}>Call</a><a className="btn" href="/enquiry">Enquire</a><a className="btn p" href={WA}>WhatsApp</a></div></>);}
