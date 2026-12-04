import {Batch,palette as p} from './primitives'
import {assets} from '../data/catalog'
export function infrastructure(b:Batch){
 const B=b.box.bind(b),C=b.cyl.bind(b),L=b.beam.bind(b)
 for(const [x,z,w,d] of [[-3,-37,47,20],[-2,4,40,30],[44,-30,42,29],[50,10,38,20],[25,47,53,29],[-43,36,36,26]]){B(x,-.16,z,w,.38,d,'#94978b');for(let i=0;i<w;i+=4)B(x-w/2+i,.045,z,.034,.015,d,'#737b72')}
 // Multilevel pipe racks, service decks, stairs and handrails.
 for(const [x,z,len] of [[-21,-42,19],[-24,-2,30],[28,-38,31],[2,33,38],[-58,43,20]]){
 for(let i=0;i<4;i++){const zz=z+i*.45;L([x,3.2,zz],[x+len,3.2,zz],.24+i*.04,i%2?p.light:'#83978c');L([x+len,3.2,zz],[x+len,.4,zz],.26,p.light);for(let j=0;j<len;j+=3.8)C(x+j,3.2,zz,.39,.12,.39,p.dark,0,0,Math.PI/2)}
 for(let j=0;j<len;j+=4){for(let k=0;k<2;k++)B(x+j,1.45,z+k*1.5,.17,2.9,.17,p.dark);B(x+j,2.94,z+.73,.3,.18,2.1,p.steel);L([x+j,.35,z],[x+j+3.8,2.89,z],.11,p.steel)}
 B(x+len/2,2.98,z+2.25,len,.14,.85,p.steel);for(let j=0;j<=len;j+=2.2)B(x+j,3.46,z+2.7,.07,1,.07,p.ochre);L([x,3.95,z+2.7],[x+len,3.95,z+2.7],.09,p.ochre)
 for(let i=0;i<14;i++)B(x-3.5+i*.25,.15+i*.213,z+2.25,.35,.13,1.05,p.steel)
 }
 for(const [x,z] of [[-16,-31],[29,36],[34,36],[-53,34],[39,36]]){
 for(let i=0;i<22;i++)B(x+.5,.25+i*.34,z+2.31,.65,.055,.065,p.dark)
 for(const xx of [x+.15,x+.85])B(xx,3.9,z+2.31,.06,7.8,.07,p.dark)
 }
 // Outdoor switchyard with transformer radiators, insulators and busbars.
 for(let i=0;i<6;i++){const x=-61+(i%3)*4.4,z=6+Math.floor(i/3)*5;B(x,.21,z,4.1,.45,4.5,p.foundation);B(x,1.52,z,2.5,2.3,2.7,'#6b817b');for(let j=0;j<9;j++)B(x-1.2+j*.3,1.4,z, .11,1.8,3.1,p.steel);for(let j=0;j<3;j++){const xx=x-.84+j*.84;C(xx,3.2,z,.25,1.15,.25,'#715c4d');for(let k=0;k<5;k++)C(xx,2.7+k*.21,z,.5,.085,.5,p.light)}}
 for(let j=0;j<3;j++){const z=5+j*4.3;for(const x of [-64,-49]){B(x,2.95,z,.27,5.9,.27,p.steel);B(x,5.4,z,1.6,.19,.25,p.steel)}L([-64,5.6,z],[-49,5.6,z],.09,p.dark)}
 // Silos, settling basins and a compact administration compound.
 for(let j=0;j<4;j++){const x=65+(j%2)*5.6,z=29+Math.floor(j/2)*6.2;C(x,1.2,z,5.15,2.4,5.15,p.foundation);C(x,2.42,z,4.92,.15,4.92,'#526c67');B(x,2.62,z,5.3,.14,.39,p.light);C(x,2.82,z,.53,.45,.53,p.steel)}
 for(const [x,z,h] of [[-22,42,4.6],[-21,52,3.5]]){B(x,h/2,z,11,h,6,'#aaa698');B(x,h+.17,z,11.55,.36,6.5,'#787e74');for(let floor=0;floor<2;floor++)for(let i=0;i<7;i++)B(x-4.7+i*1.55,1+floor*1.8,z+3.04,1.05,.94,.08,p.glass);B(x+3,1,z+3.1,1.1,2,.2,p.dark)}
 // Cooling tower shells with open exhausts.
 for(let i=0;i<3;i++){const x=49+i*4.6,z=44;C(x,.65,z,3.55,1.3,3.55,p.dark);b.put('cone',x,2.62,z,4.05,3.1,4.05,'#a59e8f');b.put('hopper',x,4.85,z,2.95,1.4,2.95,'#b3ad9e');C(x,5.56,z,2.62,.05,2.62,'#545852')}
 // Boundary fences with evenly spaced posts.
 for(const [x,z,l] of [[-30,-51,98],[-63,60,128]]){for(let j=0;j<l;j+=3.4)B(x+j,.67,z,.12,1.34,.12,p.steel);for(const y of [.55,1.1])L([x,y,z],[x+l,y,z],.055,p.dark)}
}
export function railYard(b:Batch){for(let i=0;i<9;i++){const x=-10+i*7.1,z=68;for(const xx of [-2.1,2.1])for(const zz of [-.74,.74])b.cyl(x+xx,.52,z+zz,.78,.29,.78,p.dark,Math.PI/2);b.box(x,.98,z,5.9,.42,2.2,p.dark);for(const ss of [-1,1]){b.box(x,1.65,z+ss*1.02,6.15,1.3,.14,i%3===0?'#8c6953':'#707b67');b.box(x+ss*3,1.65,z,.15,1.3,2.1,p.steel)}b.put('cone',x,1.66,z,5.84,1.12,1.92,'#655c50')}}
export function sensors(b:Batch){for(const a of assets){b.id=a.id;b.cyl(a.x+2.7,1.2,a.z+1,.105,2.4,.105,p.light);b.box(a.x+2.7,2.45,a.z+1,.4,.49,.28,'#c6ae65')}}

