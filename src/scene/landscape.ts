import {Batch} from './primitives'
export function landscape(b:Batch,h:(x:number,z:number)=>number){
 let seed=391;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 // Terraced haul road follows the face of the pit, including descending ramps.
 let last:number[]|null=null
 for(let i=0;i<230;i++){const theta=i*.055,r=1.15-i*.00375;const x=-68+28*r*Math.cos(theta),z=-24+32*r*Math.sin(theta),pt=[x,h(x,z)+.3,z];if(last){const dx=x-last[0],dz=z-last[2];b.box((x+last[0])/2,(pt[1]+last[1])/2,(z+last[2])/2,1.55,.22,Math.hypot(dx,dz)+.25,'#ab9c81',0,Math.atan2(dx,dz))}last=pt}
 for(let i=0;i<1700;i++){const x=(rand()-.5)*280,z=(rand()-.5)*210;const r=Math.hypot((x+68)/28,(z+24)/32);if(r<1.2||x>-72&&x<75&&z>-56&&z<71)continue;const sz=.22+rand()*1.15,y=h(x,z);b.put('orb',x,y+.18,z,sz*1.8,sz*.68,sz,['#737c61','#86866f','#827b66','#6e755b'][i%4],0,rand()*5)}
 for(const [ox,oz,n] of [[-69,56,19],[-70,24,10],[18,64,15],[-21,21,10],[74,-46,12],[-46,-60,14]]){for(let i=0;i<n;i++){const x=ox+i*2.75+.4*rand(),z=oz+.9*rand(),y=h(x,z),s=.75+rand()*.65;b.cyl(x,y+1.1*s,z,.25,2.2*s,.25,'#6b6250');for(let k=0;k<3;k++){const a=rand()*6.28;b.put('orb',x+.61*Math.cos(a),y+s*(1.7+.6*k),z+.55*Math.sin(a),s*1.78,s*2.15,s*1.75,['#596b51','#657456','#788260'][k],.12,rand()*5)}}}
}

