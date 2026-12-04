import {assets} from '../data/catalog'
import {engine} from '../simulation/engine'
export const kinds={PV:['Измеренная загрузка','%'],SP:['Уставка','%'],MV:['Управляющее воздействие','%'],AI:['Температура','°C'],AO:['Выход регулятора','%'],DI:['Состояние привода','0/1'],DO:['Запрос пуска','0/1']} as const
export const tags=assets.flatMap(a=>Object.entries(kinds).map(([kind,[name,unit]])=>({id:a.id+'.'+kind,asset:a.id,kind,name,unit,source:'simulation'})))
export function readValue(tag:string){const [id,kind='PV']=tag.split('.'),s=engine.twins[id]?.state;if(!s)throw Error('Неизвестный агрегат '+id);switch(kind){case 'PV':return s.pv;case 'SP':return s.sp;case 'MV':case 'AO':return s.mv;case 'AI':return engine.metrics(id)[3][1];case 'DI':return +(s.pv>1);case 'DO':return +s.run;default:throw Error('Неизвестный тег '+tag)}}

