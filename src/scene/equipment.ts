import {Batch,palette as p} from './primitives'
export function equipment(b:Batch,type:string){
 const B=b.box.bind(b),C=b.cyl.bind(b),P=b.put.bind(b),L=b.beam.bind(b),ax=Math.PI/2;const {steel,light,dark,foundation,copper,ochre,water}=p
 b.part='Опорная плита';B(0,.13,0,6.2,.26,4.3,foundation);b.part='Несущая рама'
 const pipe=(x:number,y:number,z:number,length:number)=>C(x,y,z,.29,length,.29,light,0,0,ax)
 const motor=(x:number,y:number,z:number)=>{C(x,y,z,.85,1.1,.85,'#467176',0,0,ax);for(let i=0;i<6;i++)C(x-.48+i*.18,y,z,.99,.07,.99,steel,0,0,ax);B(x,y-.45,z,1.25,.25,1.1,dark)}
 if(type==='mill'||type==='converter'){
 const cy=1.95;for(const x of [-2.05,2.05]){B(x,.55,0,1,.8,2.45,foundation);B(x,1.1,0,.78,.55,1.45,steel);C(x,cy,0,1.12,1.1,1.12,dark,0,0,ax)}
 b.part='Барабан и футеровка';b.motion='drum';if(!b.cut){C(0,cy,0,2.68,3.3,2.68,type==='mill'?steel:copper,0,0,ax);for(let i=-4;i<=4;i++)C(i*.37,cy,0,2.79,.095,2.79,light,0,0,ax)
 for(let i=0;i<14;i++){const a=i*Math.PI/7;B(0,cy+1.33*Math.cos(a),1.33*Math.sin(a),3.2,.08,.085,dark,a,0,0)}
 }else{B(0,1.09,0,2.97,.22,1.7,'#716c59');for(let i=0;i<36;i++)P('orb',Math.sin(i*21)*1.48,.95+(i%3)*.18,Math.cos(i*3)*.72,.35,.35,.35,steel)}
 b.motion='';b.part='Передача и опоры';for(const x of [-1.77,1.77])P('cone',x,cy,0,2.64,.36,2.64,light,0,0,x>0?-ax:ax)
 C(-1.43,cy,0,2.99,.28,2.99,copper,0,0,ax);motor(-1.55,.98,1.65);B(2.65,1.3,0,.8,2.18,1.12,steel);P('hopper',2.6,2.7,0,1.6,1.25,1.6,light)
 }else if(['tank','thick','ladle','float'].includes(type)){
 const n=type==='float'?3:1;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*1.72;const d=n===3?1.75:type==='thick'?4.8:3.4;const h=type==='tank'?3.4:1.65;b.part='Корпус ёмкости';if(!b.cut)C(x,h/2+.27,0,d,h,d,light);for(const y of [.37,h*.55,h+.22])C(x,y,0,d+.12,.12,d+.12,steel);b.part='Рабочая среда';b.motion='liquid';C(x,b.cut?h*.64:h+.3,0,d*.95,.1,d*.95,type==='tank'&&!b.cut?light:water);b.motion='';if(b.cut){for(let j=0;j<14;j++)P('orb',x+Math.sin(j*4)*d*.32,.55+(j%5)*.19,Math.cos(j*3)*d*.31,.14,.16,.14,'#92b9ac');C(x,1.22,0,.13,1.9,.13,steel)}b.part='Мост и привод';B(x,h+.49,0,d+.3,.18,.36,ochre);b.spin=true;C(x,h+.64,0,.49,.55,.49,dark);B(x,h+.85,0,.12,.12,d*.68,steel);b.spin=false}
 }else if(['silo','cyclone','cone','crusher'].includes(type)){
 for(let i=0;i<(type==='cyclone'?4:1);i++){const x=type==='cyclone'?(i%2-.5)*1.5:0,z=type==='cyclone'?(Math.floor(i/2)-.5)*1.5:0;const d=type==='cyclone'?1.25:2.85;b.part='Конический корпус';if(!b.cut){P('hopper',x,2.25,z,d,2,d,copper);C(x,3.75,z,d,1.05,d,steel)}else{for(let j=0;j<22;j++){const r=(.14+j*.017)*d*.55;P('orb',x+Math.cos(j*.63)*r,1.2+j*.13,z+Math.sin(j*.63)*r,.13,.13,.13,'#63b1a4')}pipe(x,3.65,z+.3,1.3)}P('cone',x,4.45,z,d,.42,d,light)}
 for(const x of [-1.65,1.65])for(const z of [-1.32,1.32])B(x,1.65,z,.18,3.1,.18,dark);B(0,2.95,0,3.8,.19,3.25,steel);pipe(0,4.75,0,3.5)
 }else if(['belt','screen','press','filter','transformer'].includes(type)){
 B(0,1.6,0,4.7,.9,2.1,steel,0,0,type==='belt'?.13:0);for(let i=-5;i<=5;i++)B(i*.4,2+(type==='belt'?i*.05:0),0,.14,.4,2.3,type==='press'?ochre:light);for(const x of [-1.8,1.8])B(x,.8,0,.38,1.2,2,dark);motor(-2,1,1.1);if(type==='belt'){b.part='Материал на ленте';b.motion='belt';for(let k=0;k<6;k++)P('orb',-1.8+k*.61,2.36,Math.sin(k)*.48,.4,.24,.33,'#866e56');b.motion=''}
 }else if(['truck','exc','drill'].includes(type)){
 B(0,.9,0,3.75,.65,1.8,ochre);for(const x of [-1.2,1.2])for(const z of [-.93,.93])C(x,.65,z,1.15,.5,1.15,p.rubber,ax);B(1.1,1.72,0,1.12,1.1,1.45,ochre);B(1.22,1.92,.73,.72,.45,.04,p.glass);if(type==='truck')B(-.76,1.7,0,2.5,.8,1.96,copper,0,0,-.12);else{L([0,1.7,0],[-1.8,4.9,0],.45,ochre,true);L([-1.8,4.9,0],[-3,2,0],.3,light,true)}
 }else if(['furnace','boiler','stack'].includes(type)){
 if(type!=='stack'){b.part='Футерованный корпус';if(!b.cut)B(-.52,1.95,0,3.32,3.3,2.9,type==='furnace'?copper:steel);else{b.part='Шлак и штейн';B(-.52,.7,0,3,.67,2.6,'#c27845');B(-.52,1.15,0,3,.22,2.6,'#846c50');B(-.52,1.95,-1.42,3.32,3.3,.18,copper)}for(let i=0;i<6;i++)C(-1.8+i*.49,2,1.5,.16,3.6,.16,light);pipe(0,3.85,0,4.1)}
 P('cone',1.4,3.75,0,1.4,7,1.4,steel);for(let i=0;i<3;i++)C(1.4,6.15+i*.49,0,.83-i*.05,.24,.83-i*.05,copper)
 }else{motor(-.9,1.04,0);b.part='Рабочее колесо';if(!b.cut)P('orb',.55,1.18,0,1.5,1.55,1.4,steel);else{for(let i=0;i<6;i++){const a=i*Math.PI/3;B(.55,1.18+.34*Math.cos(a),.34*Math.sin(a),.49,.62,.12,ochre,a,0,0)}}pipe(1.55,1.2,0,1.95);C(.6,1.95,0,.51,1.3,.51,steel);C(.6,2.62,0,.79,.12,.79,ochre);if(type==='fan'){b.spin=true;B(.6,2.79,0,2.4,.14,.33,dark);b.spin=false}if(type==='cabinet')B(0,1.9,0,2.8,3.3,1.3,light)}
}

