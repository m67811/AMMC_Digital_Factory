import {useEffect,useRef} from 'react'
import * as echarts from 'echarts/core'
import {LineChart} from 'echarts/charts'
import {GridComponent,TooltipComponent,DataZoomComponent,MarkLineComponent,ToolboxComponent,LegendComponent} from 'echarts/components'
import {CanvasRenderer} from 'echarts/renderers'
import {engine,clock,type Point} from '../simulation/engine'
import {usePlant} from '../stores/store'
echarts.use([LineChart,GridComponent,TooltipComponent,DataZoomComponent,MarkLineComponent,ToolboxComponent,LegendComponent,CanvasRenderer])
export function Trend({id,period=120,compare}:{id:string,period?:number,compare?:Point[]}){const ref=useRef<HTMLDivElement>(null),chart=useRef<echarts.EChartsType|null>(null),rev=usePlant(s=>s.rev)
 useEffect(()=>{const c=echarts.init(ref.current!);chart.current=c;const observer=new ResizeObserver(()=>c.resize());observer.observe(ref.current!);return()=>{observer.disconnect();c.dispose()}},[])
 useEffect(()=>{const h=engine.history[id].slice(-period),sp=engine.twins[id].state.sp;chart.current?.setOption({color:['#56d8be','#e5b76e'],textStyle:{color:'#91a6ae',fontFamily:'Arial'},animation:false,grid:{left:42,right:25,top:50,bottom:63},legend:{top:9,textStyle:{color:'#a8b8be'}},tooltip:{trigger:'axis'},toolbox:{right:6,feature:{saveAsImage:{backgroundColor:'#142228',name:id}}},xAxis:{type:'category',data:h.map(p=>p.t<0?p.t+' с':clock(p.t)),boundaryGap:false,axisLabel:{color:'#85999f'}},yAxis:{type:'value',name:'%',scale:true,splitLine:{lineStyle:{color:'#2c3c42'}}},dataZoom:[{type:'inside'},{type:'slider',height:16,bottom:9}],series:[{type:'line',name:id,symbol:'none',data:h.map(p=>p.v.toFixed(2)),areaStyle:{opacity:.09},markLine:{symbol:'none',label:{color:'#bdcacd'},data:[{yAxis:sp,name:'SP'},{yAxis:92,name:'Порог'}]}},...(compare?[{type:'line',name:'Сохранённый опыт',symbol:'none',data:compare.slice(-h.length).map(p=>p.v.toFixed(2))}]:[])]},true)},[id,period,rev,compare]);return <div className="trendchart" ref={ref}/>}

