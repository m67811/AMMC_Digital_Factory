import {readValue} from './tags'
import {engine,type Point} from '../simulation/engine'
export interface DataProvider{connect():Promise<void>;disconnect():Promise<void>;readTag(id:string):Promise<number>;subscribe(ids:string[],cb:(v:Record<string,number>)=>void):()=>void;getConnectionStatus():boolean}
export class SimulationDataProvider implements DataProvider{
 online=false;async connect(){this.online=true}async disconnect(){this.online=false}getConnectionStatus(){return this.online}
 async readTag(id:string){if(!this.online)throw Error('Источник отключён');return readValue(id)}
 subscribe(ids:string[],cb:(v:Record<string,number>)=>void){let live=true;const handle=setInterval(async()=>{if(this.online){const rows=await Promise.all(ids.map(async id=>[id,await this.readTag(id)]));if(live)cb(Object.fromEntries(rows))}},1000);return()=>{live=false;clearInterval(handle)}}
}
export class ReplayDataProvider extends SimulationDataProvider{
 cursor=0;constructor(public data:Record<string,Point[]>){super()}async readTag(id:string){if(!this.online)throw Error('Источник отключён');return this.data[id].filter(p=>p.t<=this.cursor).at(-1)?.v??this.data[id][0].v}
}
export function download(name:string,data:string,type='text/csv;charset=utf-8'){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

