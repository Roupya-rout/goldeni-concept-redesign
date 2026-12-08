import EnquiryForm from '../../components/EnquiryForm';
import { PHONE, WA } from '../../lib/data';
export const metadata={title:'Enquiry & callback',description:'Request a callback or schedule a site visit for Golden I, Greater Noida West.'};
export default function E(){return(<section className="sec"><div className="wrap"><h1>Request a callback</h1>
<p>Tell us what you need. We will call you back, or message us directly.</p><EnquiryForm/>
<p style={{marginTop:24}}>Or call <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a> · <a href={WA}>WhatsApp</a></p></div></section>);}
