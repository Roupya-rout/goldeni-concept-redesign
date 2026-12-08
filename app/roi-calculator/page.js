import Calculator from '../../components/Calculator';
export const metadata={title:'Rental yield calculator',description:'Estimate gross rental yield and future value for a Golden I office unit using your own assumptions.'};
export default function R(){return(<section className="sec"><div className="wrap"><h1>Rental yield calculator</h1>
<p>Start from the listed price and area, then add your own rent and growth assumptions.</p><Calculator/></div></section>);}
