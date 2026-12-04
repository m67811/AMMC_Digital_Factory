import {useState} from 'react'
import {engine,number,clock} from '../simulation/engine'
import {byId,zoneOf} from '../data/catalog'
import {tags,readValue} from '../telemetry/tags'
import {download} from '../telemetry/provider'
import {lines,rate,trace} from '../data/network'
import {usePlant} from '../stores/store'
export function Passport(){const s=usePlant(),a=byId(s.id),[tab,T]=useState('Паспорт'),[dir,D]=useState<'in'|'out'>('out');const st=engine.twins[a.id].state
 return <><div className="tagline"><code>{a.id}</code><span>{zoneOf(a).name}</span></div><h3>{a.name}</h3><div className="rowbuttons">{['Паспорт','Теги','Маршрут','История','Документы'].map(v=><button key={v} className={'btn '+(tab===v?'accent':'')} onClick={()=>T(v)}>{v}</button>)}</div>
 {tab==='Паспорт'&&<>{[['Источник','Автономный симулятор'],['Отделение',zoneOf(a).full],['Состояние',st.run?'В работе':'Остановлен'],['Наработка в опыте',clock(engine.runtime[a.id]||0)],['Обслуживание','Заводская история отсутствует']].map(([k,v])=><div className="option" key={k}><span>{k}</span>{v}</div>)}</>}
 {tab==='Теги'&&tags.filter(t=>t.asset===a.id).map(t=><div key={t.id} className="option"><code>{t.id}</code><span>{t.name}</span><b>{number(readValue(t.id),t.unit==='0/1'?0:1)} {t.unit}</b></div>)}
 {tab==='Маршрут'&&<><div className="rowbuttons"><button className={'btn '+(dir==='in'?'accent':'')} onClick={()=>D('in')}>До агрегата</button><button className={'btn '+(dir==='out'?'accent':'')} onClick={()=>D('out')}>После агрегата</button><button className="btn" onClick={()=>{s.pref({routes:true});s.set({modal:'',view:'3D-сцена'});s.cam('zone')}}>Показать линии</button></div>{lines.filter(l=>dir==='in'?l.to===a.id:l.from===a.id).map(l=><div className="option" key={l.id}><code>{l.id}</code>{l.medium}<span>{rate(l.from,l.to)>0?'Активна':'Нет потока'}</span><code>{l.from} → {l.to}</code></div>)}<p>Достижимые агрегаты</p><div className="rowbuttons">{trace(a.id,dir).map(n=><button className="btn" key={n.id} onClick={()=>s.pick(n.id)}>{n.id}</button>)}</div></>}
 {tab==='История'&&<>{engine.events.filter(e=>e.asset===a.id).map(e=><div className="option" key={e.id}><code>{clock(e.t)}</code>{e.msg}</div>)}{!engine.events.some(e=>e.asset===a.id)&&<p>Событий по агрегату ещё нет.</p>}</>}
 {tab==='Документы'&&<><p>Заводские паспорта и регламенты обслуживания не приложены. Демонстрационный паспорт содержит конфигурацию агрегата и текущие значения модели.</p><button className="btn" onClick={()=>download(a.id+'-passport.json',JSON.stringify({source:'Демонстрационный паспорт',asset:a,state:st,measurements:engine.metrics(a.id)},null,2),'application/json')}>Скачать демонстрационный паспорт</button></>}</>}

