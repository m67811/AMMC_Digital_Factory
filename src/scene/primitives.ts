import * as T from 'three'
const shapes:Record<string,T.BufferGeometry>={box:new T.BoxGeometry(1,1,1),cyl:new T.CylinderGeometry(.5,.5,1,20),cone:new T.CylinderGeometry(.22,.5,1,20),hopper:new T.CylinderGeometry(.5,.16,1,12),orb:new T.SphereGeometry(.5,16,10)}
export const palette={steel:'#788586',light:'#b0b9b4',dark:'#35464b',foundation:'#9b9c8c',copper:'#af6547',ochre:'#bb994c',glass:'#415b65',water:'#536f70',rubber:'#333d3a'}
export class Batch {
 batches=new Map<string,{matrices:T.Matrix4[],color:string,shape:string,ids:string[],parts:string[]}>()
 id='';part='Конструкция'; motion=''; offset=new T.Vector3(); scale=1; spin=false; cut=false; exploded=false
 put(shape:string,x:number,y:number,z:number,w:number,h:number,d:number,color:string,rx=0,ry=0,rz=0){
 const key=[shape,color,this.spin||this.motion?this.id:'',this.motion||(this.spin?'rotor':'')].join('|'); if(!this.batches.has(key))this.batches.set(key,{shape,color,matrices:[],ids:[],parts:[]})
 const bag=this.batches.get(key)!;const o=new T.Object3D();o.position.set(x*this.scale+this.offset.x,y*this.scale*(this.exploded?1.55:1)+this.offset.y,z*this.scale+this.offset.z);o.rotation.set(rx,ry,rz);o.scale.set(w*this.scale,h*this.scale,d*this.scale);o.updateMatrix();bag.matrices.push(o.matrix);bag.ids.push(this.id);bag.parts.push(this.part)
 }
 box(...args:Parameters<Batch['put']> extends [string,...infer P]?P:never){this.put('box',...args)}
 cyl(...args:Parameters<Batch['put']> extends [string,...infer P]?P:never){this.put('cyl',...args)}
 beam(a:number[],b:number[],r:number,color:string,square=false){const dir=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize());const e=new T.Euler().setFromQuaternion(q);this.put(square?'box':'cyl',(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,dir.length(),r,color,e.x,e.y,e.z)}
 make(){const g=new T.Group();for(const [key,b] of this.batches){const m=new T.MeshStandardMaterial({color:b.color,roughness:.74,metalness:.16});const mesh=new T.InstancedMesh(shapes[b.shape],m,b.ids.length);b.matrices.forEach((mat,i)=>mesh.setMatrixAt(i,mat));mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.ids=b.ids;mesh.userData.parts=b.parts;mesh.userData.motion=key.split('|')[3];mesh.userData.rotor=key.split('|')[2];if(mesh.userData.rotor)mesh.userData.original=b.matrices;g.add(mesh)}return g}
}

