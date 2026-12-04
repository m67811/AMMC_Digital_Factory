import {useFrame} from '@react-three/fiber'
import {useRef,useMemo} from 'react'
import * as T from 'three'
import {lines,rate} from '../data/network'
import {usePlant} from '../stores/store'
export function Flows(){const s=usePlant(),ref=useRef<T.InstancedMesh>(null);const data=useMemo(()=>lines.map(l=>{const curve=new T.CurvePath<T.Vector3>();for(let i=1;i<l.path.length;i++){const p=l.path[i-1],q=l.path[i];if(p[0]!==q[0]||p[2]!==q[2])curve.add(new T.LineCurve3(new T.Vector3(...p),new T.Vector3(...q)))}return {line:l,curve,f:.2}}),[]);useFrame((_,dt)=>{if(!ref.current)return;const o=new T.Object3D();data.forEach((d,i)=>{const visible=s.settings[d.line.kind as 'ore'|'water'|'signal'];if(s.playing)d.f=(d.f+dt*s.speed*rate(d.line.from,d.line.to)*.0008)%1;d.curve.getPoint(d.f,o.position);o.position.y+=.2;o.scale.setScalar(visible?.5:0);o.updateMatrix();ref.current!.setMatrixAt(i,o.matrix)});ref.current.instanceMatrix.needsUpdate=true});return <instancedMesh ref={ref} args={[undefined,undefined,data.length]} frustumCulled={false}><sphereGeometry args={[1,8,6]}/><meshBasicMaterial color="#e5ecbb"/></instancedMesh>}

