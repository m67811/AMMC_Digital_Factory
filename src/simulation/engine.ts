import {assets,byId,scenarios,targets,links} from '../data/catalog'
export type Point={t:number,v:number}
export type EventRow={id:number,t:number,date:string,asset:string,msg:string,level:string,value:number,limit:number,ack:boolean,clear?:number}
export type TwinState={pv:number,sp:number,mv:number,run:boolean,auto:boolean,quality:boolean}
export interface DigitalTwin{assetId:string;state:TwinState;step(input:number,disturbance:number,noise:number):void;reset():void}
export class ProcessTwin implements DigitalTwin{
 state:TwinState;integral=0;lastError=0
 constructor(public assetId:string){this.state=this.initial()}
 initial(){const v=byId(this.assetId).base;return {pv:v,sp:v,mv:v,run:v>0,auto:true,quality:true}}
 reset(){this.state=this.initial();this.integral=0;this.lastError=0}
 step(input:number,disturbance:number,noise:number){const s=this.state,err=s.sp-s.pv;this.integral=clamp(this.integral+.012*err,-10,10);s.mv=s.auto?clamp(s.sp+.28*err+this.integral+.08*(err-this.lastError),0,100):s.sp;this.lastError=err;const target=s.run?clamp(s.mv+input+disturbance+noise,0,100):0;s.pv=clamp(s.pv+clamp((target-s.pv)*.115,-2.5,2.5),0,100)}
}
const clamp=(n:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,n))
export class Engine{
 twins=Object.fromEntries(assets.map(a=>[a.id,new ProcessTwin(a.id)]));runtime:Record<string,number>={};history:Record<string,Point[]>={};events:EventRow[]=[];t=0;seed=17;scenario=0;serial=0;active=new Map<string,EventRow>();kpiHistory:number[][]=[]
 constructor(){this.reset()}
 reset(){this.t=-120;this.seed=17;this.scenario=0;this.serial=0;this.events=[];this.active.clear();this.kpiHistory=[];for(const a of assets){this.twins[a.id].reset();this.history[a.id]=[];this.runtime[a.id]=0}while(this.t<0)this.step();this.log('ML-201','Загружено начальное состояние','Информация')}
 log(asset:string,msg:string,level:string,value=0,limit=0){const row={id:++this.serial,t:this.t,date:new Date().toISOString(),asset,msg,level,value,limit,ack:false};this.events.unshift(row);if(this.events.length>500)this.events.pop();return row}
 setScenario(index:number){this.scenario=index;this.log(targets[index]||'ML-201',scenarios[index],'Информация')}
 command(id:string,edit:Partial<Pick<TwinState,'run'|'sp'|'auto'>>){const s=this.twins[id].state;if(edit.run&&this.scenario===14){this.log(id,'Пуск заблокирован последовательностью','Предупреждение');return}Object.assign(s,edit);s.sp=clamp(s.sp,0,100);this.log(id,'Изменение управления · '+(edit.sp!==undefined?edit.sp+' %':edit.run!==undefined?(edit.run?'пуск':'останов'):(edit.auto?'автоматический':'ручной')),'Информация')}
 step(){this.t++;for(const [i,a] of assets.entries()){const twin=this.twins[a.id],s=twin.state,target=targets[this.scenario]===a.id;const sources=links.filter(l=>l[1]===a.id);const upstream=sources.reduce((acc,[id])=>{const h=this.history[id];return acc+(h[Math.max(0,h.length-5)]?.v??byId(id).base)-byId(id).base},0)/Math.max(1,sources.length);this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;let d=target?([2,6,7,8,9,10,14].includes(this.scenario)?-28:28):0;if(target&&this.scenario===7)d=-130
 s.quality=!(target&&[12,13].includes(this.scenario));twin.step(upstream*.38,d,Math.sin(this.t*.12+i)*2.8+(this.seed/4294967296-.5)*1.8)
 if(this.t>0&&s.run)this.runtime[a.id]++;const h=this.history[a.id];h.push({t:this.t,v:s.pv});if(h.length>600)h.shift()
 const alarm=this.active.get(a.id),bad=!s.quality||(target&&Math.abs(s.pv-a.base)>7)||s.pv>92
 if(bad&&!alarm)this.active.set(a.id,this.log(a.id,!s.quality?'Недостоверное измерение':scenarios[this.scenario],s.quality?'Предупреждение':'Авария',s.pv,a.base+7))
 if(alarm&&!bad&&Math.abs(s.pv-a.base)<5){alarm.clear=this.t;this.active.delete(a.id)}
 }this.kpiHistory.push(this.kpis());if(this.kpiHistory.length>180)this.kpiHistory.shift()}
 kpis(){const v=(id:string)=>this.twins[id].state.pv;return [v('CR-101')*17.2,50+v('FL-301')*.48,Object.values(this.twins).reduce((sum,t)=>sum+t.state.pv*.0064,0),v('PU-402')*3.05]}
 metrics(id:string):[string,number,string][]{const v=this.twins[id].state.pv;const a=byId(id),fault=targets[this.scenario]===id;return [['Загрузка',v,'%'],['Производительность',v*(a.type==='mill'?3.12:2.65),'т/ч'],['Мощность двигателя',v*13.7,'кВт'],['Температура',a.type==='furnace'?950+v*4:30+v*.36+(fault&&this.scenario===5?35:0),'°C'],['Виброскорость',v*.032+(fault&&this.scenario===4?4:0),'мм/с'],['Давление масла',3.2+v*.019-(fault&&this.scenario===6?2.7:0),'бар'],['Частота вращения',v*.289,'об/мин'],['Расход воды',v*1.35,'м³/ч'],['Плотность пульпы',1000+v*6.2,'кг/м³']]}
}
export const engine=new Engine()
export function clock(t:number){return new Date(Math.max(0,t)*1000).toISOString().slice(11,19)}
export const number=(n:number,d=1)=>n.toLocaleString('ru-RU',{maximumFractionDigits:d,minimumFractionDigits:d})

