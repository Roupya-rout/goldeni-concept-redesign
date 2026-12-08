// All facts below come from https://www.goldeni.co.in (checked 8 Dec 2026). Anything unverified is a [placeholder].
const S = 'https://www.goldeni.co.in/images/';
export const IMG = { logo: '/logo.png', hero: S+'banner1%20(4).jpeg', b2: S+'banner2%20(2).jpeg', b3: S+'banner3%20(3).jpeg', b4: S+'banner4%20(2).jpeg', plan: S+'golden-i-floor-plan.jpg', map: S+'location-map.jpg' };
export const PHONE = '9355414443';
export const WA = `https://api.whatsapp.com/send?phone=+91${PHONE}&text=${encodeURIComponent("Hi! I'm Interested In Golden I Noida Extension. Please Share Details.")}`;
export const RERA = 'UPRERAPRJ732580';
export const DISCLAIMER = 'The website belongs to authorized channel partner of GOLDEN I - The content is for information purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without notice and properties mentioned are subject to availability. Images for representation purpose only. This is not the official website.';
export const NAV = [['/floor-plans-pricing','Floor plans & pricing'],['/amenities-specifications','Amenities'],['/location-connectivity','Location'],['/roi-calculator','ROI calculator']];
export const AMENITIES = [['water-supply.png','24 hour water supply'],['Security.png','Security'],['fire.png','Fire fighting'],['parking.png','Car parking'],['Power Supply.png','24/7 power supply'],['atm.png','ATM'],['CCTV.png','CCTV']].map(([f,t])=>({t,src:S+'icons/'+encodeURIComponent(f)}));
export const SPECS = {
  'Structure & building':['RCC framed structure with infill foam concrete blocks [earthquake-resistance claim – to be confirmed]','Beautiful facade with structural glazing','High-speed elevators','Central atrium with meeting facility'],
  'Interiors & common areas':['Italian marble / granite flooring in common areas','Luxurious office entrance and waiting lounge','Huge corridors','Luxury designer washrooms with washbasin, toilet and hand-dryer points'],
  'Services & operations':['100% DG power backup','Well-trained maintenance staff for 24x7 operations','Plumbing: UPVC double-stack, fully ventilated system','Water treatment / RO system [wording on current site is unclear – to be confirmed]'],
};
export const CONNECT = [
  ['Jewar Airport','40 mins','drive'],['New Delhi Railway Station','40 mins','[mode – to be confirmed]'],
  ['Metro','[Station name & distance – to be confirmed]','Direct connectivity to Delhi and other NCR regions'],
  ['Roads & highways','[Expressway names – to be confirmed]','Connectivity to major cities via air, roads, expressways and national highways'],
];
