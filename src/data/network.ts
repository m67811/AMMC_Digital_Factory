import {assets,byId,links,linkKind} from './catalog'
import {engine} from '../simulation/engine'
export const lines=links.map(([from,to],i)=>{const a=byId(from),b=byId(to),kind=linkKind(from,to),medium=kind==='water'?'Вода':kind==='signal'?'Сигнал':a.type==='fan'?'Воздух':from==='PU-305'?'Реагент':a.zone==='mill'||a.zone==='float'?'Пульпа':a.zone==='dry'?'Концентрат':a.type==='furnace'?'Расплав':'Руда';const h=2.1+(i%3)*.24;return {id:'LN-'+String(i+1).padStart(3,'0'),from,to,kind,medium,diameter:kind==='water'?300:kind==='signal'?0:450,path:[[a.x,h,a.z],[a.x,h,a.z+3.5],[b.x,h,a.z+3.5],[b.x,h,b.z]]}})
export function rate(from:string,to:string){const a=engine.twins[from].state,b=engine.twins[to].state;return a.run&&b.run&&a.quality?Math.min(a.pv,b.pv):0}
export function trace(id:string,direction:'in'|'out'){const found=new Set([id]),queue=[id];while(queue.length){const current=queue.shift()!;for(const l of lines){const next=direction==='in'?l.to===current&&l.from:l.from===current&&l.to;if(next&&!found.has(next)){found.add(next);queue.push(next)}}}return assets.filter(a=>found.has(a.id))}

