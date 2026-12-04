import {describe,it,expect} from 'vitest'
import {Engine} from '../src/simulation/engine'
import {assets,zones,links,byId} from '../src/data/catalog'
import {ReplayDataProvider} from '../src/telemetry/provider'
describe('автономный симулятор',()=>{
it('целостный реестр',()=>{expect(zones.length).toBe(7);expect(assets.length).toBeGreaterThanOrEqual(50);expect(new Set(assets.map(a=>a.type)).size).toBeGreaterThanOrEqual(20);for(const [f,t] of links){expect(byId(f)).toBeDefined();expect(byId(t)).toBeDefined()}})
it('воспроизводимое состояние и ограниченная история',()=>{const e=new Engine();expect(e.t).toBe(0);const initial=e.kpis();for(let i=0;i<670;i++)e.step();expect(e.history['ML-201']).toHaveLength(600);e.reset();expect(e.kpis()).toEqual(initial)})
it('отказ датчика и устранение без повторных тревог',()=>{const e=new Engine();e.setScenario(12);for(let i=0;i<15;i++)e.step();expect(e.twins['HC-203'].state.quality).toBe(false);expect(e.events.filter(r=>r.level==='Авария')).toHaveLength(1);e.setScenario(0);for(let i=0;i<180;i++)e.step();expect(e.active.has('HC-203')).toBe(false)})
it('останов и ограничение команды',()=>{const e=new Engine();e.command('PU-202',{run:false,sp:150});for(let i=0;i<90;i++)e.step();expect(e.twins['PU-202'].state.sp).toBe(100);expect(e.twins['PU-202'].state.pv).toBeLessThan(.1)})
it('воспроизведение по модельному времени',async()=>{const p=new ReplayDataProvider({A:[{t:1,v:5},{t:3,v:7}]});await p.connect();p.cursor=2;expect(await p.readTag('A')).toBe(5);p.cursor=3;expect(await p.readTag('A')).toBe(7);await p.disconnect();expect(p.getConnectionStatus()).toBe(false)})
})

