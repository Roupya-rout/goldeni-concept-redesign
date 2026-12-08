import './globals.css';
import { Fraunces, Manrope } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
const serif = Fraunces({ subsets: ['latin'], variable: '--serif' });
const sans = Manrope({ subsets: ['latin'], variable: '--sans' });
export const metadata={metadataBase:new URL('https://goldeni-concept.vercel.app'),
 title:{default:'Golden I Greater Noida West | Ready-to-move office spaces from ₹48.11 Lakhs*',template:'%s | Golden I (concept redesign)'},
 description:'Lockable office spaces in Towers T1 & T2, Greater Noida West. From 566 sq ft, from ₹48.11 Lakhs*. Occupancy Certificate received. GST free. RERA UPRERAPRJ732580.',
 robots:{index:false,follow:false},openGraph:{title:'Golden I, Greater Noida West',description:'Ready-to-move office spaces from ₹48.11 Lakhs*. Concept redesign, not the official website.',type:'website'}};
export const viewport={width:'device-width',initialScale:1};
export default function Root({children}){return(<html lang="en" className={`${serif.variable} ${sans.variable}`}><body><a href="#main" className="btn" style={{position:'absolute',left:-999}}>Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>);}
