import {create} from 'zustand'
import {engine} from '../simulation/engine'
export const defaults={quality:'Auto',light:'День',labels:true,buildings:true,equipment:true,pipes:true,conveyors:true,roads:true,utilities:true,routes:false,ore:true,water:true,signal:true,rail:true,vehicles:true,sensors:false,alerts:true,thermal:false,vibration:false,maintenance:false,performance:false,rotation:false}
export type Settings=typeof defaults
const saved=()=>{try{return {...defaults,...JSON.parse(localStorage.getItem('ammc-settings')||'{}')}}catch{return defaults}}
type Store={id:string,zone:string,view:string,modal:string,settings:Settings,rev:number,playing:boolean,speed:number,camera:{mode:string,key:number},left:boolean,right:boolean,bottom:boolean;
 set:(v:Partial<Store>)=>void;pick:(id:string,focus?:boolean)=>void;cam:(mode:string)=>void;pref:(v:Partial<Settings>)=>void;refresh:()=>void}
export const usePlant=create<Store>((set,get)=>({id:'ML-201',zone:'',view:'3D-сцена',modal:'',settings:saved(),rev:0,playing:false,speed:1,camera:{mode:'home',key:0},left:window.innerWidth>800,right:window.innerWidth>800,bottom:true,set:v=>set(v),pick:(id,focus=false)=>{set({id,right:true});if(focus)get().cam('asset')},cam:mode=>set({camera:{mode,key:get().camera.key+1}}),pref:v=>{const settings={...get().settings,...v};localStorage.setItem('ammc-settings',JSON.stringify(settings));set({settings})},refresh:()=>set({rev:get().rev+1})}))
setInterval(()=>{const s=usePlant.getState();if(s.playing){for(let i=0;i<s.speed;i++)engine.step();s.refresh()}},1000)

