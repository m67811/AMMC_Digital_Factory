import * as T from 'three'
import {Batch,palette as p} from './primitives'
import {assets,zones,links,byId,linkKind} from '../data/catalog'
import {lines} from '../data/network'
import {landscape} from './landscape'
import {infrastructure,railYard,sensors} from './infrastructure'
import {equipment} from './equipment'
const noise=(x:number,z:number)=>Math.sin(x*.17+Math.cos(z*.15))*Math.cos(z*.21)+.45*Math.sin(x*.51+z*.22)
export function elevation(x:number,z:number){const r=Math.hypot((x+68)/28,(z+24)/32)+noise(x*.48,z*.48)*.039;const outer=Math.max(0,Math.abs(x)-77,Math.abs(z)-65);return -0.32+(r<1.24?-Math.max(0,Math.floor((1.24-r)*9))*1.12:0)+Math.min(16,outer*.23)*(1+.52*noise(x*.28,z*.28))+.12*noise(x,z)}
export function ground(){const geo=new T.PlaneGeometry(530,460,450,390);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,colors=[];const c=new T.Color();for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),h=elevation(x,z);pos.setY(i,h);c.set(h<-1?'#a18e74':'#9d9b85');c.offsetHSL(.006*Math.sin(x),.012*noise(x,z),noise(x,z)*.033+Math.sin(x*27+z*54)*.036+noise(x*.49,z*.42)*.021+(h<-1?(Math.abs(Math.round(h))%3)*.026:0));colors.push(c.r,c.g,c.b)}geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 const cv=document.createElement('canvas');cv.width=cv.height=256;const ctx=cv.getContext('2d')!;const im=ctx.createImageData(256,256);let seed=7;for(let i=0;i<im.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let v=145+seed/4294967296*110;im.data.set([v,v,v,255],i)}ctx.putImageData(im,0,0);const map=new T.CanvasTexture(cv);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(24,21);const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,map,roughness:.98}));m.receiveShadow=true;return m}
function hall(b:Batch,x:number,z:number,w:number,d:number,h:number,roof:string){const B=b.box.bind(b);B(x,.2,z,w+1,.4,d+1,'#a6a79b');B(x,h/2+.36,z,w,h,d,'#a2a69d')
 for(const s of [-1,1]){const zz=z+s*d/2;B(x,h*.62,zz,w-.5,h*.26,.09,'#485b5c');for(let i=-w/2+.28;i<w/2;i+=1.25){B(x+i,h/2+.35,zz+s*.08,.09,h,.12,'#697775');B(x+i,h+.73,z+s*d/4,.07,.12,d*.51,'#a2a59a',s*.17)}
 B(x,h+.67,z+s*d/4,w+.55,.25,d*.52,roof,s*.17);for(let i=-w/2+1.6;i<w/2;i+=3.4)B(x+i,h+.86,z+s*d*.29,1.65,.15,1.2,'#687b7d',s*.17)}
 for(const s of [-1,1]){B(x+s*w/2,1.7,z,.13,3.15,d*.43,'#51615e');for(let j=0;j<6;j++)B(x+s*(w/2+.08),.45+j*.48,z,.08,.06,d*.43,'#84908b')}
 B(x,h+1.13,z,w*.81,.67,1.3,'#647473');B(x,h+1.55,z,w*.82,.19,1.55,'#b1b4a8')}
function gallery(b:Batch,a:number[],c:number[]){const L=b.beam.bind(b),dx=c[0]-a[0],dz=c[2]-a[2],len=Math.hypot(dx,dz),nx=-dz/len*.78,nz=dx/len*.78
 for(const s of [-1,1]){const at=(t:number,y:number)=>[a[0]+dx*t+nx*s,a[1]+(c[1]-a[1])*t+y,a[2]+dz*t+nz*s];L(at(0,0),at(1,0),.2,'#785c45',true);L(at(0,1.25),at(1,1.25),.14,'#c2a17b',true);const n=Math.ceil(len/2.3);for(let i=0;i<n;i++){L(at(i/n,0),at((i+1)/n,1.25),.13,'#a38764',true);L(at(i/n,1.25),at((i+1)/n,0),.09,'#806951',true);if(i%4===0){const v=at(i/n,0);L(v,[v[0],0,v[2]],.27,'#626d67',true)}}}b.beam(a,c,1.1,'#65675c',true)}
export function site(){const groups:Record<string,T.Object3D>={terrain:ground()};let b=new Batch();landscape(b,elevation);groups.landscape=b.make();b=new Batch()
 for(const x of [-32,24,72])b.box(x,-.07,0,3.2,.15,126,'#68706a');for(const z of [-52,-14,24,62]){const start=z<0?-32:-74;b.box((start+78)/2,-.04,z,78-start,.16,3.4,'#69716b')}
 for(let x=-71;x<79;x+=4.4)for(const z of [-52,-14,24,62])if(x>-32||z>0)b.box(x,.065,z,1.4,.02,.075,'#c4bb98')
 groups.roads=b.make();b=new Batch();for(let i=0;i<50;i++){let x=-115+i*4.4;b.box(x,-.03,68,4.4,.2,3.6,'#77776a');for(let j=0;j<4;j++)b.box(x+j*1.1,.11,68,.27,.16,2.5,'#6d6053')}for(const z of [67.26,68.74])b.box(-5,.23,z,218,.17,.13,'#a5aba5');railYard(b);groups.rail=b.make();b=new Batch()
 const halls=[[-13,-46,24,8,4],[0,-28,18,7,4],[-12,-5,24,7.6,5],[6,15,23,6.8,4.6],[40,-42,28,8,5],[47,-19,26,7,4.5],[52,1,23,6.8,4],[43,53,21,9,6],[17,36,27,8.4,7],[-49,47,21,7,3.7],[-45,22,15,6,3.4],[5,57,13,6,3.9]]
 halls.forEach(([x,z,w,d,h],i)=>hall(b,x,z,w,d,h,['#8c9998','#a0aaa2','#9a7866','#889492'][i%4]))
 for(const [x,z,r,h] of [[-21,-31,2.1,6],[-16,-31,2.1,6],[29,36,2.3,9],[34,36,2.3,9],[39,36,2.3,9],[-53,34,2.4,5],[-59,34,2.4,5]]){b.cyl(x,h/2,z,r*2,h,r*2,p.light);b.put('cone',x,h+.43,z,r*2.06,.87,r*2.06,p.steel);for(let y=1;y<h;y+=1.5)b.cyl(x,y,z,r*2.03,.09,r*2.03,p.steel)}
 for(const [x,z,h] of [[11,38,15],[15,38,18],[40,46,12]]){b.put('cone',x,h/2,z,1.75,h,1.75,'#a3947e');for(let i=0;i<4;i++)b.cyl(x,h-1-i*.95,z,.89+i*.05,.47,.89+i*.05,'#ae715d')}
 for(let i=0;i<13;i++){const x=-64+(i%5)*3.8,z=-49+Math.floor(i/5)*3.4;b.put('cone',x,1.4,z,6,3,5,'#87765f')}
 infrastructure(b);groups.buildings=b.make();b=new Batch()
 for(const [a,c] of [[[-45,1,-27],[-24,6,-40]],[[-20,5,-37],[-13,6,-5]],[[-9,6,-4],[26,6,-31]],[[29,5,-32],[45,4,-21]],[[50,4,-17],[56,4,2]],[[48,4,12],[30,7,35]]])gallery(b,a,c);groups.conveyors=b.make();b=new Batch()
 for(let k=0;k<3;k++){const z=19+k*.6;b.beam([-47,2.9,z],[61,2.9,z],.29+k*.1,['#a9b4ac','#a27854','#768e88'][k]);b.beam([60+k*.6,2.9,19],[60+k*.6,2.9,-33],.32,p.light)}for(let x=-47;x<62;x+=5){b.box(x,1.35,20,.28,2.7,.35,p.dark);b.box(x,2.62,20,.45,.25,2.8,p.steel)}
 groups.pipes=b.make();b=new Batch()
 for(const a of assets){b.offset.set(a.x,elevation(a.x,a.z)+.36,a.z);b.id=a.id;equipment(b,a.type)}groups.equipment=b.make();b=new Batch()
 for(let i=0;i<39;i++){const x=-70+(i%13)*11.5,z=[-52,24,62][Math.floor(i/13)]+2.4;b.cyl(x,2.3,z,.15,4.6,.15,p.steel);b.box(x+.47,4.55,z,1.05,.16,.26,p.light);b.box(x+.85,4.42,z,.43,.16,.34,'#dfc486')}
 groups.utilities=b.make();b=new Batch();sensors(b);groups.sensors=b.make();b=new Batch();for(const k of ['ore','water','signal']){for(const l of lines.filter(l=>l.kind===k)){for(let i=1;i<l.path.length;i++){const prev=l.path[i-1],next=l.path[i];if(prev[0]!==next[0]||prev[2]!==next[2])b.beam(prev,next,.24,k==='water'?'#45a5d7':k==='signal'?'#4bcbb2':'#d8a44c')}}groups[k]=b.make();b=new Batch()}return groups}

