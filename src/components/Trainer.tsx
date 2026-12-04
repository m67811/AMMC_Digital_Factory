import {useEffect,useRef,useState} from 'react'
import {readTrainers,type Trainer as Entry} from '../services/integrations'
import {engine} from '../simulation/engine'
import {readValue} from '../telemetry/tags'
export function Trainer({id}:{id:string}){const [items,I]=useState<Entry[]>([]),[active,A]=useState<Entry|null>(null),[ready,R]=useState(false),[error,E]=useState('');const frame=useRef<HTMLIFrameElement>(null)
 useEffect(()=>{readTrainers().then(all=>I(all.filter(m=>m.assets.includes(id)))).catch(e=>E(String(e)))},[id])
 useEffect(()=>{if(!active)return;const origin=new URL(active.url,location.href).origin;function onMessage(e:MessageEvent){if(e.source===frame.current?.contentWindow&&e.origin===origin&&e.data?.type==='ammc.ready')R(true)}window.addEventListener('message',onMessage);return()=>window.removeEventListener('message',onMessage)},[active])
 useEffect(()=>{if(!active||!ready)return;const origin=new URL(active.url,location.href).origin;const timer=setInterval(()=>{const tags=Object.fromEntries(Object.entries(active.tags).map(([local,remote])=>[remote,readValue(local)]));frame.current?.contentWindow?.postMessage({type:'ammc.state',asset:id,time:engine.t,tags,events:engine.events.filter(e=>e.asset===id).slice(0,8)},origin)},1000);return()=>clearInterval(timer)},[active,ready,id])
 return <>{error&&<p>{error}</p>}{items.map(m=><div className="option" key={m.id}>{m.name}<button className="btn" onClick={()=>{A(m);R(false)}}>Встроить</button><a className="btn" href={m.url} target="_blank" rel="noopener noreferrer">Отдельное окно</a></div>)}{active&&<><p>{ready?'Канал обмена активен':'Ожидание сигнала готовности тренажёра'}</p><iframe ref={frame} title={active.name} src={active.url} style={{width:'100%',height:320}} sandbox="allow-scripts allow-same-origin"/></>}</>}

