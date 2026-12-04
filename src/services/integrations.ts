export type Trainer={id:string;name:string;url:string;assets:string[];tags:Record<string,string>}
export async function readTrainers():Promise<Trainer[]>{const response=await fetch('/data/trainers.json');if(!response.ok)throw Error('Реестр тренажёров недоступен');return response.json()}
export type ReadOnlyGateway={protocol:'REST'|'WebSocket'|'OPC UA'|'MQTT'|'Modbus TCP';endpoint:string;readOnly:true;tagMap:Record<string,string>}
export interface AdviserModel{kind:'rule'|'LSTM'|'GRU'|'DNN'|'LightGBM'|'XGBoost'|'RUL'|'MPC'|'Soft Sensor'|'Physics-informed';evaluate(values:Readonly<Record<string,number>>):Promise<{reason:string,priority:string,action:string}[]>}

